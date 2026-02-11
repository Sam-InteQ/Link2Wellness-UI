import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GymMonthlyFeesComponent } from './gym-monthly-fees.component';

describe('GymMonthlyFeesComponent', () => {
  let component: GymMonthlyFeesComponent;
  let fixture: ComponentFixture<GymMonthlyFeesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GymMonthlyFeesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GymMonthlyFeesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
