import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { ViewMembershipCardComponent } from './view-membership-card.component';

describe('ViewMembershipCardComponent', () => {
  let component: ViewMembershipCardComponent;
  let fixture: ComponentFixture<ViewMembershipCardComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ ViewMembershipCardComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ViewMembershipCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
