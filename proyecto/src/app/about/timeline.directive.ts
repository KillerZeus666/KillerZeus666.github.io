import { AfterViewInit, Directive, ElementRef, NgZone, OnDestroy, Renderer2 } from '@angular/core';

/**
 * Línea de tiempo progresiva: la línea se dibuja a medida que se hace scroll
 * (variable CSS --tl-progress) y cada hito aparece al entrar en pantalla.
 * Con prefers-reduced-motion o sin IntersectionObserver se muestra completa.
 */
@Directive({ selector: '[appTimeline]' })
export class TimelineDirective implements AfterViewInit, OnDestroy {
  private observer?: IntersectionObserver;
  private mutations?: MutationObserver;
  private frame = 0;
  private readonly onScroll = () => {
    if (!this.frame) {
      this.frame = requestAnimationFrame(() => {
        this.frame = 0;
        this.updateProgress();
      });
    }
  };

  constructor(
    private readonly host: ElementRef<HTMLElement>,
    private readonly renderer: Renderer2,
    private readonly zone: NgZone
  ) {}

  ngAfterViewInit(): void {
    const node = this.host.nativeElement;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || typeof IntersectionObserver === 'undefined') {
      this.renderer.addClass(node, 'tl-static');
      return;
    }

    this.renderer.addClass(node, 'tl-animated');
    this.zone.runOutsideAngular(() => {
      this.observer = new IntersectionObserver(
        entries => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-in');
              this.observer?.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.2, rootMargin: '0px 0px -12% 0px' }
      );
      Array.from(node.children).forEach(child => this.observer!.observe(child));
      // Al cambiar de idioma los hitos se vuelven a crear: también se observan
      this.mutations = new MutationObserver(records => {
        records.forEach(r => r.addedNodes.forEach(n => n instanceof Element && this.observer?.observe(n)));
        this.updateProgress();
      });
      this.mutations.observe(node, { childList: true });

      window.addEventListener('scroll', this.onScroll, { passive: true });
      window.addEventListener('resize', this.onScroll, { passive: true });
      this.updateProgress();
    });
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.mutations?.disconnect();
    cancelAnimationFrame(this.frame);
    window.removeEventListener('scroll', this.onScroll);
    window.removeEventListener('resize', this.onScroll);
  }

  /** Porcentaje de la línea que ya pasó el 75 % de la altura de la ventana. */
  private updateProgress(): void {
    const rect = this.host.nativeElement.getBoundingClientRect();
    const reach = window.innerHeight * 0.75 - rect.top;
    const progress = rect.height > 0 ? Math.min(1, Math.max(0, reach / rect.height)) : 1;
    this.host.nativeElement.style.setProperty('--tl-progress', progress.toFixed(3));
  }
}
