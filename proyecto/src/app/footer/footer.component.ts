import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';
import { LINKS, SECTION_IDS } from '../i18n';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css']
})
export class FooterComponent {
  readonly texts$ = this.languageService.texts$;
  readonly sectionIds = SECTION_IDS;
  readonly links = LINKS;
  readonly year = new Date().getFullYear();

  constructor(private readonly languageService: LanguageService) {}
}
