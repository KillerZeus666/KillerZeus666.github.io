import { AfterViewInit, Component, HostListener, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { LanguageService } from '../services/language.service';
import { Lang, SECTION_IDS, SectionId } from '../i18n';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements AfterViewInit, OnDestroy {
  readonly texts$ = this.languageService.texts$;
  readonly sectionIds = SECTION_IDS;

  language: Lang = this.languageService.getLanguage();
  menuOpen = false;
  scrolled = false;
  activeId: SectionId = 'home';

  private observer?: IntersectionObserver;
  private readonly subscription: Subscription;

  constructor(private readonly languageService: LanguageService) {
    this.subscription = this.languageService.language$.subscribe(lang => (this.language = lang));
  }

  ngAfterViewInit(): void {
    if (!('IntersectionObserver' in window)) {
      return;
    }
    // Resalta el enlace de la sección que ocupa el centro de la pantalla
    this.observer = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.activeId = entry.target.id as SectionId;
          }
        }
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    for (const id of this.sectionIds) {
      const el = document.getElementById(id);
      if (el) {
        this.observer.observe(el);
      }
    }
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
    this.subscription.unsubscribe();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    this.scrolled = window.scrollY > 8;
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeMenu();
  }

  @HostListener('window:resize')
  onResize(): void {
    if (window.innerWidth > 1060) {
      this.closeMenu();
    }
  }

  toggleMenu(): void {
    this.menuOpen = !this.menuOpen;
  }

  closeMenu(): void {
    this.menuOpen = false;
  }

  setLanguage(lang: Lang): void {
    this.languageService.setLanguage(lang);
  }
}
