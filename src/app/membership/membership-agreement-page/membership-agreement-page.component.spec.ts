import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MembershipAgreementPageComponent } from './membership-agreement-page.component';

describe('MembershipAgreementPageComponent', () => {
  let component: MembershipAgreementPageComponent;
  let fixture: ComponentFixture<MembershipAgreementPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ MembershipAgreementPageComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(MembershipAgreementPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
