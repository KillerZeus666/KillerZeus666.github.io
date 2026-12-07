import { Component } from '@angular/core';
import { LanguageService } from '../services/language.service';
import { Project } from '../i18n';

@Component({
  selector: 'app-projects',
  templateUrl: './projects.component.html',
  styleUrls: ['./projects.component.css']
})
export class ProjectsComponent {
  readonly texts$ = this.languageService.texts$;

  constructor(private readonly languageService: LanguageService) {}

  trackById(_: number, project: Project): string {
    return project.id;
  }
}
