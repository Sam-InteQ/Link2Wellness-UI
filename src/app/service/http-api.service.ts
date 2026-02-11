import { Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { CookieService, CookieOptions } from 'ngx-cookie';
import { HttpClient, HttpHeaders } from '@angular/common/http';

const httpOptions = {
  headers: new HttpHeaders({
    'Content-Type':  'application/json',
    'accept' : 'application/json'
  })
};

@Injectable({
  providedIn: 'root'
})
export class HttpApiService {
  

  constructor(private _cookieService:CookieService, private http: HttpClient) { }

  getSessionHeaders() {
    return {
      headers: new HttpHeaders({
        'Content-Type':  'application/json',
        'accept' : 'application/json',
        //'Authorization': 'Bearer ' + this._cookieService.get('session_id'),
        'Authorization': 'Bearer ' + localStorage.getItem('session_id'),
        //'userid': this._cookieService.get('user_id')
        'userid':localStorage.getItem('user_id')
        })
      }
  }
  sendRebateEmail(data:FormData) {
 
    let rebateheaders = new HttpHeaders();

    let url = environment.api_server + environment.apis.send_rebate_email;
    return this.http.post(url, data, {
      headers: rebateheaders
    });
  }

  agreement(enc_offer_code) {
    const url = environment.api_server + environment.apis.agreement;
    return this.http.get(`${url}?enc_offer_code=${enc_offer_code}`, httpOptions);
  }
  getSidValue() {
    let id = localStorage.getItem('customer_id');
    let club_code = localStorage.getItem('club_code');
    const url = environment.api_server + environment.apis.activations + '?id='+id+'&clubCode=' +club_code+ '&benefitCode=GSPRE';
    return this.http.get(url, this.getSessionHeaders());
  }

  enrollment(payload) {
    const url = environment.api_server + environment.apis.enrollment;
    return this.http.post(url, payload, httpOptions);
  }

  getDataHttp(url:string) {

    return this.http.get(url);
}
 
getSavearoundUrl(data) {
  let url = environment.api_server +  '/members/benefits/savearound?id=' +data.customer_id+ '&clubCode=' +data.p_club_code+ '&firstName=' +data.p_first_name+ '&lastName=' +data.p_last_name;
  return this.http.get(url, this.getSessionHeaders());
}
  register(data) {
    let url = environment.api_server + environment.apis.register;
    return this.http.post(url, data, httpOptions);
  }

  login(data) {
    let url = environment.api_server + environment.apis.login;
    return this.http.post(url, data, httpOptions);
  }

  getMembershipsforEmail(email) {
    let url = environment.api_server + environment.apis.mem_for_email + '?companyId=' + environment.company_id + '&websiteId=' + environment.website_id + '&email=' + email;
    return this.http.get(url, httpOptions);
  }

  sendEmail(data) {
    let url = environment.api_server + environment.apis.send_reset_email;
    return this.http.post(url, data, httpOptions);
  }

  validatePwResetToken(token) {
    let url = environment.api_server + environment.apis.email_token_validate + '?companyId=' + environment.company_id + '&websiteId=' + environment.website_id + '&token=' + token;
    return this.http.get(url, httpOptions);
  }

  resetPassword(data, id) {
    let url = environment.api_server + '/members/passwords' + '?id=' + id;
    return this.http.put(url, data, httpOptions);
  }

  updateProfilePwd(data, id) {
    let url = environment.api_server + '/members/profile?id=' + id;
    return this.http.patch(url, data, this.getSessionHeaders());
  }

  getBenefits(id){
    let url = environment.api_server + '/members/benefits?id=' + id + '&companyId=' + environment.company_id + '&websiteId=' + environment.website_id;
    return this.http.get(url, this.getSessionHeaders());
  }

  getBenefitsPublic(id){
    let url = environment.api_server + '/members/benefits?id=' + id + '&companyId=' + environment.company_id + '&websiteId=' + environment.website_id;
    return this.http.get(url, httpOptions);
  }

  updateMemProfile(data, id){
    let url = environment.api_server + '/memberships/profile?id=' + id ;
    return this.http.patch(url, data, this.getSessionHeaders());
  }

  getMemInfo(id){
    let url = environment.api_server + '/memberships/meminfo?id=' + id + '&companyId=' + environment.company_id + '&websiteId=' + environment.website_id;
    return this.http.get(url, this.getSessionHeaders());
  }
  cancelMembership(customerId, data) {
    const url = `${environment.api_server}${environment.apis.cancel_membership}?id=${customerId}`;
    const options = {
      ...this.getSessionHeaders(),
      body: data
    };

    return this.http.delete(url, options);
  }

  membershipAgreement(token) {
    let url = environment.api_server + environment.apis.privacy_terms_data;
    return this.http.get(`${url}?p_etoken=${token}`, httpOptions)
  }

  agreementOffer(id) {
    let url = environment.api_server + environment.apis.privacy_terms_data;
    return this.http.get(`${url}?p_etoken=CUSTOMER_ID:${id}`, httpOptions)
  }

  get_sesame_sso_token(payload){
    let url = environment.api_server + '/members/benefits/sesame_token';
    return this.http.post(url, payload, this.getSessionHeaders());
  }

  validateToken(token,companyId,webId) {
    let url = environment.api_server + environment.apis.validate_token + '?pTokenType=Combined Link2Wellness&pToken=' + token + '&companyId=' + companyId + '&websiteId='+ webId;
    return this.http.get(url, httpOptions);
  }

  getMemInfo1(id){
    let url = environment.api_server + '/memberships/meminfo?id=' + id + '&companyId=' + environment.company_id + '&websiteId=' + environment.website_id;
    return this.http.get(url, httpOptions);
  }


  /**
   * API to get the data to fill placeholders in Terms of Use/Privacy
   ----------------------------------------------------------------------------*/
   getPrivacyTermsData(clubCode) {
    let url = environment.api_server + environment.apis.privacy_terms_data+'?p_etoken=CLUB:'+clubCode;

    return this.http.get(url, httpOptions);
  }

  getTemplate(api_key,api_value,mem_state,template) {
    let url = environment.template_server;
    let lang = localStorage.getItem('lang') ? localStorage.getItem('lang') : 'en' ;
    // let lang_url = localStorage.getItem('isSpanish');
    // let lang = '';
    // if(lang_url == 'true') {
    //   lang = 'es';
    // }
    // else {
    //   lang = 'en';
    // }
    // let lang_url = window.location.host.split('.');    
    // lang = lang_url[0] === 'es' ? 'es' : 'en';
    return this.http.get(`${url}?api_key=${api_key}&api_value=${api_value}&companyId=${environment.company_id}&websiteId=${environment.website_id}&mem_state=${mem_state}&template=${template}&language=${lang}&site=l2w`, httpOptions)
  }
  
  

}
