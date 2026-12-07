import { TimelineDirective } from './timeline.directive';
import { RevealDirective } from '../reveal.directive';
import { IconComponent } from '../icon/icon.component';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { AboutComponent } from './about.component';

describe('AboutComponent', () => {
  let component: AboutComponent;
  let fixture: ComponentFixture<AboutComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [AboutComponent, IconComponent, RevealDirective, TimelineDirective],
      schemas: [CUSTOM_ELEMENTS_SCHEMA]
    });
    fixture = TestBed.createComponent(AboutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should move between tabs with the arrow keys', () => {
    component.onTabKeydown(new KeyboardEvent('keydown', { key: 'ArrowRight' }));
    expect(component.activeTab).toBe('journey');
    component.onTabKeydown(new KeyboardEvent('keydown', { key: 'End' }));
    expect(component.activeTab).toBe('interests');
  });
});
