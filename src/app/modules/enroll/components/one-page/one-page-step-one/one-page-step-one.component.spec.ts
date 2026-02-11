import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { OnePageStepOneComponent } from './one-page-step-one.component';

describe('OnePageStepOneComponent', () => {
  let component: OnePageStepOneComponent;
  let fixture: ComponentFixture<OnePageStepOneComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ OnePageStepOneComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(OnePageStepOneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
