import { Component, ElementRef, QueryList, ViewChildren } from '@angular/core';
import { LanguageService } from '../services/language.service';

type TabId = 'profile' | 'journey' | 'interests';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css']
})
export class AboutComponent {
  readonly texts$ = this.languageService.texts$;
  readonly tabs: TabId[] = ['profile', 'journey', 'interests'];
  readonly reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;

  activeTab: TabId = 'profile';

  @ViewChildren('tabButton') private tabButtons!: QueryList<ElementRef<HTMLButtonElement>>;

  constructor(private readonly languageService: LanguageService) {}

  get activeIndex(): number {
    return this.tabs.indexOf(this.activeTab);
  }

  setTab(tab: TabId): void {
    this.activeTab = tab;
  }

  /** Patrón de pestañas WAI-ARIA: flechas, Inicio y Fin mueven el foco y activan la pestaña. */
  onTabKeydown(event: KeyboardEvent): void {
    const current = this.tabs.indexOf(this.activeTab);
    let next: number;
    switch (event.key) {
      case 'ArrowRight':
      case 'ArrowDown':
        next = (current + 1) % this.tabs.length;
        break;
      case 'ArrowLeft':
      case 'ArrowUp':
        next = (current - 1 + this.tabs.length) % this.tabs.length;
        break;
      case 'Home':
        next = 0;
        break;
      case 'End':
        next = this.tabs.length - 1;
        break;
      default:
        return;
    }
    event.preventDefault();
    this.setTab(this.tabs[next]);
    this.tabButtons.get(next)?.nativeElement.focus();
  }
}
