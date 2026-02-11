import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { TwoPageStepTwoComponent } from './two-page-step-two.component';

describe('TwoPageStepTwoComponent', () => {
  let component: TwoPageStepTwoComponent;
  let fixture: ComponentFixture<TwoPageStepTwoComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ TwoPageStepTwoComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(TwoPageStepTwoComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
