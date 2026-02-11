import { ComponentFixture, TestBed } from '@angular/core/testing';

import { VitaminsRebatesComponent } from './vitamins-rebates.component';

describe('VitaminsRebatesComponent', () => {
  let component: VitaminsRebatesComponent;
  let fixture: ComponentFixture<VitaminsRebatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ VitaminsRebatesComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(VitaminsRebatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
