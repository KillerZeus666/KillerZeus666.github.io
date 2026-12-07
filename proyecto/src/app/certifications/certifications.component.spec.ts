import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CertificationsComponent } from './certifications.component';
import { IconComponent } from '../icon/icon.component';
import { LogoComponent } from '../icon/logo.component';
import { RevealDirective } from '../reveal.directive';
import { CERTIFICATIONS } from '../i18n';

describe('CertificationsComponent', () => {
  let fixture: ComponentFixture<CertificationsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [CertificationsComponent, IconComponent, LogoComponent, RevealDirective]
    });
    fixture = TestBed.createComponent(CertificationsComponent);
    fixture.detectChanges();
  });

  it('shows the first credentials and expands to all of them', () => {
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelectorAll('.cert').length).toBe(6);
    root.querySelector<HTMLButtonElement>('.cert-actions button')!.click();
    fixture.detectChanges();
    expect(root.querySelectorAll('.cert').length).toBe(CERTIFICATIONS.length);
    expect(CERTIFICATIONS.length).toBe(14);
  });

  it('formats dates in the active language', () => {
    expect(fixture.componentInstance.formatDate('2026-12', ['Ene','Feb','Mar','Abr','May','Jun','Jul','Ago','Sep','Oct','Nov','Dic'], '-')).toBe('Dic 2026');
  });
});
