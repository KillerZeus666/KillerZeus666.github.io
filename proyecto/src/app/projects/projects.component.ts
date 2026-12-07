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

  /** Proyectos con la descripción completa desplegada. */
  private readonly expanded = new Set<string>();

  constructor(private readonly languageService: LanguageService) {}

  isExpanded(id: string): boolean {
    return this.expanded.has(id);
  }

  toggle(id: string): void {
    if (!this.expanded.delete(id)) {
      this.expanded.add(id);
    }
  }

  trackById(_: number, project: Project): string {
    return project.id;
  }
}
