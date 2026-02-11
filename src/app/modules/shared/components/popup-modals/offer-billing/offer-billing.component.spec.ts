import { ComponentFixture, TestBed } from '@angular/core/testing';

import { OfferBillingComponent } from './offer-billing.component';

describe('OfferBillingComponent', () => {
  let component: OfferBillingComponent;
  let fixture: ComponentFixture<OfferBillingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ OfferBillingComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(OfferBillingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
