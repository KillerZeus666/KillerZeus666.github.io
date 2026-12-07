import { IconComponent } from '../icon/icon.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroComponent } from './hero.component';

describe('HeroComponent', () => {
  let component: HeroComponent;
  let fixture: ComponentFixture<HeroComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [HeroComponent, IconComponent]
    });
    fixture = TestBed.createComponent(HeroComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load the local profile photo', () => {
    const img = (fixture.nativeElement as HTMLElement).querySelector('.photo') as HTMLImageElement;
    expect(img.getAttribute('src')).toBe('assets/imgkt.jpg');
  });
});
