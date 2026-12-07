import { Component } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { LanguageService } from '../services/language.service';
import { TECH_LOGOS } from '../icon/tech-logos';

interface RenderedLogo {
  viewBox: string;
  color: string;
  svg: SafeHtml;
}

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  readonly texts$ = this.languageService.texts$;

  /** Logos oficiales listos para pintar (contenido estático propio, no proviene del usuario). */
  readonly logos: Partial<Record<string, RenderedLogo>> = Object.fromEntries(
    Object.entries(TECH_LOGOS).map(([label, l]) => [
      label,
      { viewBox: l.viewBox, color: l.color, svg: this.sanitizer.bypassSecurityTrustHtml(l.body) }
    ])
  );

  constructor(
    private readonly languageService: LanguageService,
    private readonly sanitizer: DomSanitizer
  ) {}
}
