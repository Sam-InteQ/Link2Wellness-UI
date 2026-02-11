import { NgModule } from '@angular/core';
import { Routes, RouterModule, ExtraOptions  } from '@angular/router';
import { AuthGuardService }            from './service/guards/auth-guard.service';
import { RouteGuardService }           from './service/guards/route-guard.service';
import { environment} from '../environments/environment';
import { HomeComponent } from "./home/home.component";
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';
import { PrivacyComponent } from './privacy/privacy.component';
import { FaqComponent } from './faq/faq.component';
import { MembershipComponent } from './membership/membership.component';
import { TermsComponent } from './terms/terms.component';
import { ContactUsComponent } from './contact-us/contact-us.component';
import { LoginComponent } from './users/login/login.component';
import { RegisterComponent } from './users/register/register.component';
import { ForgotPasswordComponent } from './users/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './users/reset-password/reset-password.component';
import { CancelMembershipComponent } from './membership/cancel-membership/cancel-membership.component';
import { CancelSuccessComponent } from './membership/cancel-success/cancel-success.component';
import { MembershipAgreementPageComponent } from './membership/membership-agreement-page/membership-agreement-page.component';
import { AccessGuardService } from './service/guards/access-guard.service';
import { EnrollComponent } from './enroll-pages/enroll/enroll.component';
import { EnrollHomeComponent } from './enroll-pages/enroll-home/enroll-home.component';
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

const routerOptions: ExtraOptions = {
    scrollPositionRestoration: 'enabled',
    anchorScrolling: 'enabled',
    scrollOffset: [0, 64]
};

const routes: Routes = [
  { path: "home", component: HomeComponent,title:"Home" },
  { path: "privacy", component: PrivacyComponent,title:"Privacy" },
  { path: "terms", component: TermsComponent,title:"Terms" },
  { path: "faq", component: FaqComponent,title:"FAQ" },
  { path: "contact_us", component: ContactUsComponent,title:"Contact Us" },
  { path: "login", component: LoginComponent,title:"Login", canActivate: [RouteGuardService] },
  { path: "register", component: RegisterComponent,title:"Register", canActivate: [RouteGuardService] },
  { path: "forgot_password", component: ForgotPasswordComponent,title:"Forgot password", canActivate: [RouteGuardService] },
  { path: "set_password", component: ResetPasswordComponent,title:"Set password", canActivate: [RouteGuardService] },
  { path: "membership", component: MembershipComponent,title:"Membership", canActivate: [AuthGuardService] },
  { path: "cancel_membership", component: CancelMembershipComponent,title:"Cancel membership", canActivate: [AuthGuardService] },
  { path: "membership_card", component: ViewMembershipCardComponent,title:"Membership card"},
  { path: "cancel_success", component: CancelSuccessComponent,title:"Cancel success"},
  { path: "membership_agreement", component: MembershipAgreementPageComponent,title:"Membership agreement" },
  { path: "gym_healthclub_initiation_fee", component: GymHealthclubFeeComponent,title:"Gym Health Club Initiation Fee", data: {ben_code: environment.benefits.gym_healthclub_initiation_fee}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "telemedicine", component: TelemedicineComponent,title:"Telemedicine", data: {ben_code: environment.benefits.telemedicine}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "telemed", component: TelemedicineBenefit2Component,title:"Telemed"},
  { path: "newtelemed", component: NewTelemedicineComponent,title:"New Telemed", data: {ben_code: environment.benefits.telemdicine_sesame}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "telemed_value_ad", component: NewTelemedicineComponent,title:"Telemed Value Ad", data: {ben_code: environment.benefits.telemedicine_value_ad}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "prescription_discounts", component: PrescriptionDiscountsComponent,title:"Prescription discounts", data: {ben_code: environment.benefits.prescription_discounts}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "otc_medicines", component: OtcMedicinesComponent,title:"OTC Medicine", data: {ben_code: environment.benefits.otc_medicines}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "vitamins_rebates", component: VitaminsRebatesComponent,title:"Vitamins rebates", data: {ben_code: environment.benefits.vitamins_rebates}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "gym_healthclub_monthly_fees", component: GymMonthlyFeesComponent,title:"Gym healthclub monthly fee", data: {ben_code: environment.benefits.gym_healthclub_monthly_fees}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "gym_healthclub_monthly_fees/rebateform", component: RebateFormComponent,title:"Rebate form", data: {ben_code: environment.benefits.gym_healthclub_monthly_fees}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "gym_healthclub_initiation_fee/rebateform", component: RebateFormComponent,title:"Rebate form", data: {ben_code: environment.benefits.gym_healthclub_monthly_fees}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "otc_medicines/rebateform", component: RebateFormComponent,title:"Rebate form", data: {ben_code: environment.benefits.gym_healthclub_monthly_fees}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "vitamins_rebates/rebateform", component: RebateFormComponent,title:"Rebate form", data: {ben_code: environment.benefits.gym_healthclub_monthly_fees}, canActivate: [AuthGuardService,AccessGuardService] },
  { path: "success", component: ConfirmationPageComponent,title:"Success", canActivate: [AuthGuardService] },
  /*{ path: ':company/enroll_complete', children: [{path: '**', component: EnrollComponent,canActivate: [RouteGuardService]}]},
  { path: 'enroll/404', component: PageNotFoundComponent},
  { path: ':company/enroll', children: [{path: '**', component: EnrollHomeComponent,canActivate: [RouteGuardService]}]},*/
  { path: ":company/enroll", loadChildren: () => import('./modules/enroll/enroll.module').then((m) => m.EnrollModule) },
  { path: "enroll", loadChildren: () => import('./modules/enroll/enroll.module').then((m) => m.EnrollModule) },
  { path: "", redirectTo: "home", pathMatch: "full" },
  { path: "es", redirectTo: "home", pathMatch: "full" },
  { path: "ES", redirectTo: "home", pathMatch: "full" },
  { path: '404', component: PageNotFoundComponent },
  { path: 'error/:message', component: ErrorComponent },
  { path: '**', redirectTo: '/404' }
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes, routerOptions)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
