import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { EnrollLayoutComponent } from './enroll-layout.component';

describe('EnrollLayoutComponent', () => {
  let component: EnrollLayoutComponent;
  let fixture: ComponentFixture<EnrollLayoutComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ EnrollLayoutComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(EnrollLayoutComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
