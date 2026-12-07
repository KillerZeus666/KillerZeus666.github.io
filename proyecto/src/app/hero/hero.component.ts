import { Component, OnDestroy, OnInit } from '@angular/core';
import { Subscription } from 'rxjs';
import { LanguageService } from '../services/language.service';
import { LINKS } from '../i18n';

@Component({
  selector: 'app-hero',
  templateUrl: './hero.component.html',
  styleUrls: ['./hero.component.css']
})
export class HeroComponent implements OnInit, OnDestroy {
  readonly texts$ = this.languageService.texts$;
  readonly links = LINKS;

  /** Parte del titular ya "escrita" por el efecto de máquina de escribir. */
  typed = '';

  private subscription?: Subscription;
  private timer?: ReturnType<typeof setTimeout>;

  constructor(private readonly languageService: LanguageService) {}

  ngOnInit(): void {
    this.subscription = this.languageService.texts$.subscribe(t => this.typeText(t.hero.role));
  }

  ngOnDestroy(): void {
    this.subscription?.unsubscribe();
    clearTimeout(this.timer);
  }

  private typeText(text: string): void {
    clearTimeout(this.timer);
    const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      this.typed = text;
      return;
    }
    this.typed = '';
    let i = 0;
    const step = () => {
      i++;
      this.typed = text.slice(0, i);
      if (i < text.length) {
        this.timer = setTimeout(step, 42);
      }
    };
    this.timer = setTimeout(step, 450);
  }
}
