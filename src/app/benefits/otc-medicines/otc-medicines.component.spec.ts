import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OtcMedicinesComponent } from './otc-medicines.component';

describe('OtcMedicinesComponent', () => {
  let component: OtcMedicinesComponent;
  let fixture: ComponentFixture<OtcMedicinesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OtcMedicinesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OtcMedicinesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
