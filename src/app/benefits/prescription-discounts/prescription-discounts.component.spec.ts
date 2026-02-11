import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrescriptionDiscountsComponent } from './prescription-discounts.component';

describe('PrescriptionDiscountsComponent', () => {
  let component: PrescriptionDiscountsComponent;
  let fixture: ComponentFixture<PrescriptionDiscountsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrescriptionDiscountsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(PrescriptionDiscountsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
