import { Directive, ElementRef, Input, OnDestroy, OnInit, Renderer2 } from '@angular/core';

/**
 * Revela el elemento con un fundido suave cuando entra en pantalla.
 * Uso: <div appReveal> o <div [appReveal]="i"> (i = posición para escalonar el retraso).
 * Con prefers-reduced-motion el elemento se muestra de inmediato.
 */
@Directive({ selector: '[appReveal]' })
export class RevealDirective implements OnInit, OnDestroy {
  @Input() appReveal: number | '' = '';

  private observer?: IntersectionObserver;
  private failsafe?: ReturnType<typeof setTimeout>;

  constructor(private readonly el: ElementRef<HTMLElement>, private readonly renderer: Renderer2) {}

  ngOnInit(): void {
    const node = this.el.nativeElement;
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion || !('IntersectionObserver' in window)) {
      return;
    }

    this.renderer.addClass(node, 'reveal-on-scroll');
    const step = typeof this.appReveal === 'number' ? this.appReveal : 0;
    if (step > 0) {
      node.style.setProperty('--reveal-delay', `${Math.min(step, 5) * 90}ms`);
    }

    // Protección: el observer siempre notifica al empezar a observar. Si no lo hace
    // (navegador o iframe que lo pausa), se muestra el contenido para no dejarlo oculto.
    let notified = false;
    this.failsafe = setTimeout(() => {
      if (!notified) {
        this.renderer.removeClass(node, 'reveal-on-scroll');
        this.observer?.disconnect();
      }
    }, 2500);

    this.observer = new IntersectionObserver(
      entries => {
        notified = true;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.renderer.addClass(node, 'is-visible');
            this.observer?.disconnect();
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    clearTimeout(this.failsafe);
    this.observer?.disconnect();
  }
}
