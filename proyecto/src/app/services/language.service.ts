import { Inject, Injectable } from '@angular/core';
import { DOCUMENT } from '@angular/common';
import { Meta, Title } from '@angular/platform-browser';
import { BehaviorSubject, Observable, map } from 'rxjs';
import { Lang, TEXTS, Texts } from '../i18n';

const STORAGE_KEY = 'kg-lang';

@Injectable({
  providedIn: 'root'
})
export class LanguageService {
  private readonly languageSubject = new BehaviorSubject<Lang>(LanguageService.initialLanguage());
  readonly language$: Observable<Lang> = this.languageSubject.asObservable();
  readonly texts$: Observable<Texts> = this.language$.pipe(map(lang => TEXTS[lang]));

  constructor(
    @Inject(DOCUMENT) private readonly document: Document,
    private readonly title: Title,
    private readonly meta: Meta
  ) {
    this.applyToDocument(this.languageSubject.value);
  }

  getLanguage(): Lang {
    return this.languageSubject.value;
  }

  setLanguage(lang: Lang): void {
    if (lang === this.languageSubject.value) {
      return;
    }
    this.languageSubject.next(lang);
    try {
      localStorage.setItem(STORAGE_KEY, lang);
    } catch {
      /* almacenamiento no disponible (modo privado): se ignora */
    }
    this.applyToDocument(lang);
  }

  private applyToDocument(lang: Lang): void {
    const t = TEXTS[lang].meta;
    this.document.documentElement.lang = lang;
    this.title.setTitle(t.title);
    this.meta.updateTag({ name: 'description', content: t.description });
    this.meta.updateTag({ property: 'og:title', content: t.title });
    this.meta.updateTag({ property: 'og:description', content: t.description });
    this.meta.updateTag({ property: 'og:locale', content: t.locale });
    this.meta.updateTag({ name: 'twitter:title', content: t.title });
    this.meta.updateTag({ name: 'twitter:description', content: t.description });
  }

  private static initialLanguage(): Lang {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'es' || stored === 'en') {
        return stored;
      }
    } catch {
      /* sin acceso a localStorage */
    }
    // Español por defecto: es el idioma principal del portafolio
    return 'es';
  }
}
