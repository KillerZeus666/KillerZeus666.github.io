import { Component, ElementRef, ViewChild } from '@angular/core';
import { LanguageService } from '../services/language.service';
import { CERTIFICATIONS, Certification } from '../i18n';

/** Cantidad de credenciales visibles antes de desplegar el resto. */
const INITIAL_VISIBLE = 6;

@Component({
  selector: 'app-certifications',
  templateUrl: './certifications.component.html',
  styleUrls: ['./certifications.component.css']
})
export class CertificationsComponent {
  readonly texts$ = this.languageService.texts$;
  readonly certifications = CERTIFICATIONS;
  readonly initialVisible = INITIAL_VISIBLE;

  expanded = false;

  @ViewChild('grid') private grid?: ElementRef<HTMLElement>;

  constructor(private readonly languageService: LanguageService) {}

  get visible(): Certification[] {
    return this.expanded ? this.certifications : this.certifications.slice(0, INITIAL_VISIBLE);
  }

  get hiddenCount(): number {
    return this.certifications.length - INITIAL_VISIBLE;
  }

  /** 'AAAA-MM' → 'Dic 2026' / 'Dec 2026' según el idioma. */
  formatDate(date: string | undefined, months: string[], fallback: string): string {
    if (!date) {
      return fallback;
    }
    const [year, month] = date.split('-');
    return `${months[Number(month) - 1]} ${year}`;
  }

  toggle(): void {
    this.expanded = !this.expanded;
    if (this.expanded) {
      // Lleva el foco a la primera credencial nueva para usuarios de teclado
      setTimeout(() => {
        this.grid?.nativeElement.querySelectorAll<HTMLElement>('.cert')[INITIAL_VISIBLE]?.focus();
      });
    }
  }

  trackByName(_: number, cert: Certification): string {
    return cert.name;
  }
}
