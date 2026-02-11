import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GymHealthclubFeeComponent } from './gym-healthclub-fee.component';

describe('GymHealthclubFeeComponent', () => {
  let component: GymHealthclubFeeComponent;
  let fixture: ComponentFixture<GymHealthclubFeeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GymHealthclubFeeComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(GymHealthclubFeeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
