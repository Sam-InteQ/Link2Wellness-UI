import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule }   from '@angular/forms';
import { EnrollformComponent } from './components/enrollform/enrollform.component';
import { PopupModalComponent } from './components/popup-modals/popup-modal/popup-modal.component';
import { AllBenefitsComponent } from './components/popup-modals/all-benefits/all-benefits.component';
import { OfferBillingComponent } from './components/popup-modals/offer-billing/offer-billing.component';
import { ModalModule } from 'ngx-bootstrap/modal';
import { RouterModule } from '@angular/router';
import { PageNotFoundComponent } from './components/page-not-found/page-not-found.component';

@NgModule({
    declarations: [
      EnrollformComponent,
      PopupModalComponent,
      AllBenefitsComponent,
      OfferBillingComponent,
      PageNotFoundComponent
    ],
    imports: [
      CommonModule,
      FormsModule,
      ReactiveFormsModule,
      ModalModule.forChild(),
      RouterModule
    ],
    exports: [
      EnrollformComponent,
      PopupModalComponent,
      AllBenefitsComponent,
      OfferBillingComponent,
      PageNotFoundComponent
    ]
})
export class SharedModule {}