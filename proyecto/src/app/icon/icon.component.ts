import { ChangeDetectionStrategy, Component, Input, OnChanges } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';
import { ICONS, IconName } from './icons';

/**
 * Ícono SVG de línea (Tabler Icons) con grosor de trazo uniforme.
 * Hereda el color del texto (currentColor) y es decorativo (aria-hidden).
 */
@Component({
  selector: 'app-icon',
  template: `<svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    [attr.width]="size"
    [attr.height]="size"
    fill="none"
    stroke="currentColor"
    [attr.stroke-width]="stroke"
    stroke-linecap="round"
    stroke-linejoin="round"
    aria-hidden="true"
    focusable="false"
    [innerHTML]="svg"
  ></svg>`,
  styles: [':host{display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;line-height:0}svg{display:block}'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class IconComponent implements OnChanges {
  @Input({ required: true }) name!: IconName;
  @Input() size: number | string = 20;
  @Input() stroke = 1.75;

  svg: SafeHtml = '';

  constructor(private readonly sanitizer: DomSanitizer) {}

  ngOnChanges(): void {
    // Contenido estático y propio (icons.ts), no proviene del usuario
    this.svg = this.sanitizer.bypassSecurityTrustHtml(ICONS[this.name] ?? '');
  }
}
