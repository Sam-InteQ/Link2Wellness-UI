import { BrowserModule } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { HttpClientModule, HTTP_INTERCEPTORS, HttpClient } from '@angular/common/http';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CookieModule } from 'ngx-cookie';
import { FormsModule, ReactiveFormsModule }   from '@angular/forms';
import { NgIdleKeepaliveModule } from '@ng-idle/keepalive';
import { CollapseModule } from 'ngx-bootstrap/collapse';
import { ModalModule } from 'ngx-bootstrap/modal';
import { BsDropdownModule } from 'ngx-bootstrap/dropdown';
import { AccordionModule } from 'ngx-bootstrap/accordion';
import { TabsModule } from 'ngx-bootstrap/tabs';
import { APP_BASE_HREF,CommonModule  } from '@angular/common';

import { CarouselModule } from 'ngx-owl-carousel-o';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './home/home.component';

import {TranslateCompiler, TranslateModule, TranslateLoader} from '@ngx-translate/core';
import {TranslateHttpLoader} from '@ngx-translate/http-loader';
import {TranslateMessageFormatCompiler, MESSAGE_FORMAT_CONFIG} from 'ngx-translate-messageformat-compiler';

import { CommonService, getBaseLocation} from './service/common.service';
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { HeaderComponent } from './header/header.component';
import { FooterComponent } from './footer/footer.component';
import { FaqComponent } from './faq/faq.component';
import { TermsComponent } from './terms/terms.component';
import { PrivacyComponent } from './privacy/privacy.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { LoginComponent } from './users/login/login.component';
import { RegisterComponent } from './users/register/register.component';
import { ForgotPasswordComponent } from './users/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './users/reset-password/reset-password.component';
import { MembershipComponent } from './membership/membership.component';
import { BreadcrumbComponent } from './breadcrumb/breadcrumb.component';
import { PersonalInfoComponent } from './membership/personal-info/personal-info.component';
import { UpdatePwComponent } from './membership/update-pw/update-pw.component';
import { CancelMembershipComponent } from './membership/cancel-membership/cancel-membership.component';
import { MembershipAgreementPageComponent } from './membership/membership-agreement-page/membership-agreement-page.component';
import { CancelSuccessComponent } from './membership/cancel-success/cancel-success.component';
import { EnrollComponent } from './enroll-pages/enroll/enroll.component';
import { EnrollHeaderComponent } from './enroll-pages/enroll-header/enroll-header.component';
import { EnrollHomeComponent } from './enroll-pages/enroll-home/enroll-home.component';
import { StartHereComponent } from './enroll-pages/enroll-home/start-here/start-here.component';
import { AllBenefitsComponent } from './enroll-pages/pop-up-modals/all-benefits/all-benefits.component';
import { OfferBillingComponent } from './enroll-pages/pop-up-modals/offer-billing/offer-billing.component';
import { PopupModalComponent } from './enroll-pages/pop-up-modals/popup-modal/popup-modal.component';
import { SpaDetailsComponent } from './enroll-pages/pop-up-modals/spa-details/spa-details.component';
import { EnrollModule } from './modules/enroll/enroll.module';
import { GymHealthclubFeeComponent } from './benefits/gym-healthclub-fee/gym-healthclub-fee.component';
import { TelemedicineComponent } from './benefits/telemedicine/telemedicine.component';
import { PrescriptionDiscountsComponent } from './benefits/prescription-discounts/prescription-discounts.component';
import { OtcMedicinesComponent } from './benefits/otc-medicines/otc-medicines.component';
import { VitaminsRebatesComponent } from './benefits/vitamins-rebates/vitamins-rebates.component';
import { GymMonthlyFeesComponent } from './benefits/gym-monthly-fees/gym-monthly-fees.component';
import { ViewMembershipCardComponent } from './membership/view-membership-card/view-membership-card.component';
import { TelemedicineBenefit2Component } from './benefits/telemedicine-benefit2/telemedicine-benefit2.component';
import { RebateFormComponent } from './benefits/rebate-form/rebate-form.component';
import { ConfirmationPageComponent } from './benefits/confirmation-page/confirmation-page.component';
import { NewTelemedicineComponent } from './benefits/new-telemedicine/newtelemedicine.component';
import { ErrorComponent } from './error/error.component';
import { TranslatePipe } from './pipes/translate.pipe';
import { TranslationService } from './service/translation.service';


export function HttpLoaderFactory(http: HttpClient): TranslateHttpLoader {
  return new TranslateHttpLoader(http, './assets/i18n/', '.json?v=' + Date.now());
}

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    PageNotFoundComponent,
    HeaderComponent,
    FooterComponent,
    FaqComponent,
    TermsComponent,
    PrivacyComponent,
    ContactUsComponent,
    LoginComponent,
    RegisterComponent,
    ForgotPasswordComponent,
    ResetPasswordComponent,
    MembershipComponent,
    BreadcrumbComponent,
    PersonalInfoComponent,
    UpdatePwComponent,
    CancelMembershipComponent,
    MembershipAgreementPageComponent,
    CancelSuccessComponent,
    EnrollComponent,
    EnrollHeaderComponent,
    EnrollHomeComponent,
    StartHereComponent,
    AllBenefitsComponent,
    OfferBillingComponent,
    PopupModalComponent,
    SpaDetailsComponent,
    GymHealthclubFeeComponent,
    TelemedicineComponent,
    PrescriptionDiscountsComponent,
    OtcMedicinesComponent,
    VitaminsRebatesComponent,
    GymMonthlyFeesComponent,
    ViewMembershipCardComponent,
    TelemedicineBenefit2Component,
    RebateFormComponent,
    ConfirmationPageComponent,
    NewTelemedicineComponent,
    ErrorComponent,
    TranslatePipe
  ],
  imports: [
    BrowserModule,
    // TranslateModule.forRoot({
    //   loader: {
    //       provide: TranslateLoader,
    //       useFactory: HttpLoaderFactory,
    //       deps: [HttpClient]
    //   },
    //   compiler: {
    //       provide: TranslateCompiler,
    //       useClass: TranslateMessageFormatCompiler
    //   }
    // }),
    CommonModule,
    BrowserAnimationsModule,
    AppRoutingModule,
    ReactiveFormsModule,
    CarouselModule,
    FormsModule,
    HttpClientModule,
    EnrollModule,
    CookieModule,
    BsDropdownModule.forRoot(),
    AccordionModule.forRoot(),
    CookieModule.withOptions(),
    TabsModule.forRoot(),
    CollapseModule.forRoot(),
    ModalModule.forRoot(),
    NgIdleKeepaliveModule.forRoot(),
  ],
  providers: [CommonService,
  {
    provide: APP_BASE_HREF,
    useFactory: getBaseLocation
  },
  {
    provide: MESSAGE_FORMAT_CONFIG,
    useValue: { locales: ['en', 'es'] }
  },TranslationService],
  bootstrap: [AppComponent]
})
export class AppModule { }
