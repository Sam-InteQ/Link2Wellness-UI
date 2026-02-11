import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { EnrollhomeComponent } from './enroll-home.component';

describe('EnrollhomeComponent', () => {
  let component: EnrollhomeComponent;
  let fixture: ComponentFixture<EnrollhomeComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ EnrollhomeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EnrollhomeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
