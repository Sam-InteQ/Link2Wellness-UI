import { Injectable } from '@angular/core';
import {BehaviorSubject, Observable, Subject} from 'rxjs';
import { CookieService, CookieOptions } from 'ngx-cookie';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CommonService {

  private emitLoginSource = new Subject<any>();
  loginEmitted$ = this.emitLoginSource.asObservable();

  private emitMemInfoResponseSource = new Subject<any>();
  memInfoResponseEmitted$ = this.emitMemInfoResponseSource.asObservable();

  private emitClientChangeSource = new Subject<any>();
  clientChangeEmitted$ = this.emitClientChangeSource.asObservable();

  private emitMemberDatailsChangeSource = new Subject<any>();
  memberDetailsChangeEmitted$ = this.emitMemberDatailsChangeSource.asObservable();

  private emitLoginShownSource = new Subject<any>();
  loginShownEmitted$ = this.emitLoginShownSource.asObservable();

  private isSSOSubject = new BehaviorSubject<any>(false);
  isSSOEmitted$ = this.isSSOSubject.asObservable();

  private isSingleBenefitSubject = new BehaviorSubject<any>(false);
  isSingleBenefitEmitted$ = this.isSingleBenefitSubject.asObservable();

  private isCombinedUserSubject = new BehaviorSubject<any>(false);
  isCombinedUserEmitted$ = this.isCombinedUserSubject.asObservable();

  isToggled = false;
  message: string = '';
  membership_details: any = [];
  benefitList = [];
  sel_membership;
  invalidTokenMsg = '';
  inactive_timeout: number;
  session_exp_err: string = '';
  benefitContent : any;
  benefitCode: any;
  selectedClient = environment.default_theme;
  sso_token = '';
  ref_url: string = '';
  
  constructor(private _cookieService:CookieService) {
    this.inactive_timeout = environment.inactive_timeout;
   }

   emitIsCombinedUser(isCombinedUser) : void {
    localStorage.setItem('is_combined_user', isCombinedUser);
    this.isCombinedUserSubject.next(isCombinedUser)
  }

   emitIsSingleBenefit(isSingleBenefit: string) : void {
    localStorage.setItem('is_single_benefit', isSingleBenefit);
    this.isSingleBenefitSubject.next(isSingleBenefit)
  }

  emitIsSSO(isSSO: string) : void {
    localStorage.setItem('is_sso', isSSO);
    this.isSSOSubject.next(isSSO)
  }

  emitLoginShown(): void {
    this.emitLoginShownSource.next();
  }

   setBenefitContent(content) {
     this.benefitContent = content;
     this.emitClientChangeSource.next();
   }

   setSelectedClient(client){
     this.selectedClient = client;
   }

   getSelectedClient(){
    return this.selectedClient;
  }

   getBenefitContent() {
     return this.benefitContent;
   }

   cookie_options: CookieOptions;
  /**
   * Emit event to detect login in app component
   */
  emitLogin(code) {
    this.benefitCode = code;
    this.emitLoginSource.next();
  }

  emitMemberDetails() {
    this.emitMemberDatailsChangeSource.next();
  }

  setSessionError(err) {
    if(err) {
    this.session_exp_err = "Session Expired. Please login again."
  }
  }

  getSessionError() {
    return this.session_exp_err;
  }

  setTemplateStyle(css) {
    let oldStyleEle = document.querySelector('style[data-type="dynamic"]')
    if(oldStyleEle) {
      oldStyleEle.remove();
    }
    let style = document.createElement('style');
    style.setAttribute("data-type", "dynamic"); 
    style.innerText = css;
    document.getElementsByTagName("head")[0].appendChild(style);
  }
  
  /**
   * Emit event to detect combined user/not in app component
   */
  emitMemInfoResponse(data) {
    this.emitMemInfoResponseSource.next(data);
  }

  setCookieExpiry() {
    var date = new Date();
    var minutes = this.inactive_timeout;
    date.setTime(date.getTime() + (minutes * 60 * 1000));
    this.cookie_options = {
      expires: date
    }
  }

  /**
   * Update Cookie expiration time after user activity
   */
  updateExpiryTime() {
    this.setCookieExpiry();
    this.cookie_options.secure = environment.cookieOptions.secure;
    // this._cookieService.put('user_id', this._cookieService.get('user_id'), this.cookie_options); 
    // this._cookieService.put('session_id', this._cookieService.get('session_id'), this.cookie_options);

    localStorage.setItem('session_id', localStorage.getItem('session_id'));
    localStorage.setItem('user_id', localStorage.getItem('user_id'));
  }

  getMenuToggleValue(){
    return this.isToggled;
  }

  setMenuToggleValue(selectedValue){
    this.isToggled = selectedValue;
  }

  setMembershipDetails(data) {
    this.membership_details = data;
  }

  setSSOToken(ssoToken) {
    this.sso_token = ssoToken;
  }

  getSSOToken() {
    return this.sso_token ? this.sso_token : localStorage.getItem('ssotoken');
  }

  getMembershipDetails() {
    return (this.membership_details.length > 0) ? this.membership_details : JSON.parse(localStorage.getItem('membership'));
  }

  setSuccessMessage(data) {
    this.message = data;
  }

  setSelectedMembership(data) {
    this.sel_membership = data;
  }

  getSelectedMembership() {
    return this.sel_membership ? this.sel_membership : JSON.parse(localStorage.getItem('selectedMember'));
  }

  setPromptMessage(data) {
    this.message = data;
  }

  setInvalidTokenErrorMsg(msg){
    this.invalidTokenMsg = msg;
  }

  getInvalidTokenErrorMsg(){
   return this.invalidTokenMsg;
  }

  setRefUrl(url) {
    this.ref_url = url;
  }

  clearRefUrl() {
    this.ref_url = "";
  }

  clearSession() {
    this._cookieService.removeAll();
    this.emitLogin('');
    localStorage.setItem('logged_in', 'false');
    localStorage.removeItem('selectedMember');
    localStorage.removeItem('customer_id');
    localStorage.removeItem('enrollment_dt');
    localStorage.removeItem('logged_in');
    localStorage.removeItem('subscription');
    localStorage.removeItem('benefit_list');
    localStorage.removeItem('is_sso');
    localStorage.removeItem('is_single_benefit');
    localStorage.removeItem('is_combined_user');
    localStorage.removeItem('TELEMED_VAL_AD');
    localStorage.removeItem('session_id');
    localStorage.removeItem('user_id');
    this.ref_url = "";
  }
  getErrorMessage(errorResponse:any) {
    let serverError:string;
    let lang = localStorage.getItem('lang');
    serverError = (lang && lang == 'en')  ? 'Server Error' : 'Error del servidor';  
    if(lang == 'es') errorResponse.error.message =  errorResponse.error.message.replace('Internal error occurred.','Se produjo un error interno.');
    let error = errorResponse.error && errorResponse.error.message ? errorResponse.error.message : serverError;
    let lastColonIndex = error.lastIndexOf(':');

    return lastColonIndex >= 0 ? error.substr(lastColonIndex + 1).trim() : error;
  }
  getBenefitList() {
    if(this.benefitList.length > 0){
      return this.benefitList;
    }
    else if((JSON.parse(localStorage.getItem('benefit_list'))) && (JSON.parse(localStorage.getItem('benefit_list'))).length > 0){
      return JSON.parse(localStorage.getItem('benefit_list'));
    }
    else{
      return [];
    }
  }
  setBenefitList(list){
    this.benefitList = list;
  }
}

export function getBaseLocation() {
  let paths: string[] = location.pathname.split('/').splice(1, 1);
  let isValidPath = false;
  environment.client.map((element)=>{
    if(element.subdomain && element.subdomain.indexOf(paths[0]) >=0){
      isValidPath = true;
      return;
    }
  });
  if(paths && paths[0] && isValidPath){
    return '/' + paths[0];
  } else {
    return '/';
  }  
}
