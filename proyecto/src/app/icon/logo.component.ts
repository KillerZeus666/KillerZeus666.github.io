import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { LOGOS, LogoName } from './logos';

/**
 * Logo monocromático de una entidad emisora (currentColor).
 * Si no hay logo disponible en una librería estándar, muestra las iniciales.
 */
@Component({
  selector: 'app-logo',
  template: `
    <svg
      *ngIf="svg; else initialsTpl"
      xmlns="http://www.w3.org/2000/svg"
      [attr.viewBox]="viewBox"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      [innerHTML]="svg"
    ></svg>
    <ng-template #initialsTpl>
      <span class="initials" [class.long]="initials.length > 2" aria-hidden="true">{{ initials }}</span>
    </ng-template>
  `,
  styles: [
    `:host{display:inline-grid;place-items:center;width:100%;height:100%}
     svg{width:58%;height:58%;display:block}
     .initials{font-family:var(--font-sans);font-weight:700;font-size:.95rem;letter-spacing:.02em;line-height:1}
     .initials.long{font-size:.72rem;letter-spacing:.04em}`
  ],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class LogoComponent implements OnChanges {
  @Input() name?: LogoName;
  @Input() initials = '';

  svg: SafeHtml | null = null;
  viewBox = '0 0 24 24';

  constructor(private readonly sanitizer: DomSanitizer) {}

  ngOnChanges(): void {
    const logo = this.name ? LOGOS[this.name] : undefined;
    this.viewBox = logo?.viewBox ?? '0 0 24 24';
    // Contenido estático y propio (logos.ts), no proviene del usuario
    this.svg = logo ? this.sanitizer.bypassSecurityTrustHtml(logo.body) : null;
  }
}
