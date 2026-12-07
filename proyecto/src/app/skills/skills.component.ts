import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';

@Component({
  selector: 'app-skills',
  templateUrl: './skills.component.html',
  styleUrls: ['./skills.component.css']
})
export class SkillsComponent {
  readonly texts$ = this.languageService.texts$;

  constructor(private readonly languageService: LanguageService) {}
}
