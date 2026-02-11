import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelemedicineBenefit2Component } from './telemedicine-benefit2.component';

describe('TelemedicineBenefit2Component', () => {
  let component: TelemedicineBenefit2Component;
  let fixture: ComponentFixture<TelemedicineBenefit2Component>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ TelemedicineBenefit2Component ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(TelemedicineBenefit2Component);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
