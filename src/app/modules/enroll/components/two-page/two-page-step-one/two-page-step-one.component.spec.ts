import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TwoStepComponent } from './two-page-step-one.component';

describe('TwoStepComponent', () => {
  let component: TwoStepComponent;
  let fixture: ComponentFixture<TwoStepComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TwoStepComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TwoStepComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
