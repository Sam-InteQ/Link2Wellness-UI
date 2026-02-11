import { Component, OnInit, ViewEncapsulation  } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CookieService } from 'ngx-cookie';
import { HttpApiService } from '../../service/http-api.service';
import { CommonService } from "./../../service/common.service";
import { environment } from '../../../environments/environment';
import { TranslationService } from 'src/app/service/translation.service';

@Component({
  selector: 'app-membership-agreement-page',
  templateUrl: './membership-agreement-page.component.html',
  styleUrls: ['./membership-agreement-page.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class MembershipAgreementPageComponent implements OnInit {

  tokenAvailable: boolean = false;
  isLoggedIn: boolean = false;
  show_loading: boolean = false;
  token = ''
  agreementData;
  offer_code;
  customer_id;
  links: any[] = [];
  error: string;
memInfo;
actualBenefitList = [];
environmentVars: any = environment;
agreementHTML = '';
disclosureHTML = '';
mem_state;

  constructor(private router: Router, private commonservice: CommonService, private _cookieService: CookieService, protected route: ActivatedRoute, private apiService: HttpApiService,private translationService: TranslationService) { }

  ngOnInit() {
    this.customer_id = localStorage.getItem('customer_id');
    //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
    this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
    // var url = localStorage.getItem('isSpanish');
    var lang = localStorage.getItem('lang');
    this.translationService.language$.subscribe(lang => {
      this.updateBreadcrumbLinks();
      window.scrollTo(0, 0);
      this.callMemInfo();

    });
    this.updateBreadcrumbLinks(); 
    this.membershipAgtCalls();

    // if(url == 'true') {
    //   this.links = [{name: 'Inicio', url: ""}, {name: 'ACUERDO DE MEMBRESÍA'}];
    // }
    // else {
    //   this.links = [{name: 'HOME', url: ""}, {name:  'MEMBERSHIP AGREEMENT'}];
    // }
  
    window.scrollTo(0, 0);
    
    this.callMemInfo();
  this.actualBenefitList = this.commonservice.getBenefitList();
    if(this.actualBenefitList.length == 0){
     let benefit_list = JSON.parse(localStorage.getItem('benefit_list'));
     if(benefit_list && benefit_list !== null){
      this.commonservice.setBenefitList(benefit_list);
     }
    }
  }

  getMemInfo(token){
    this.show_loading = true;
    this.apiService.validatePwResetToken(token).subscribe((data:any)=>{
      this.getBenefits(data.data.customer_id);    
    }, error=>{
      this.show_loading = false;
      this.error = this.commonservice.getErrorMessage(error);
    });
  }

  callMemInfo() {
    this.show_loading = true;
    this.apiService.getMemInfo(this.customer_id).subscribe(
      (response: any) => {
        this.show_loading = false;
        this.mem_state = response.data.state_province;
        this.getTemplates('p_customer_id',this.customer_id);
      },
      errorResponse => {
        this.show_loading = false;
      }
    );
  }
  updateBreadcrumbLinks(){
    this.links = [
      { name: this.translationService.translate('bread_crumbs.home'), url: '' },
      { name: this.translationService.translate('bread_crumbs.mem_agmt'), url: '/membership_agreement' },
    ];
    
  }


  getTemplates(api_key,api_value) {
    this.show_loading = true;
    Promise.all([this.getTemplate(api_key,api_value,this.mem_state,'mem_agreement'), this.getTemplate(api_key,api_value,'','disclosures')]).then((responses: any) => {
      let css = responses[0].content.css + responses[1].content.css;
      this.commonservice.setTemplateStyle(css);
      this.agreementHTML = responses[0].content.html;
      this.disclosureHTML = responses[1].content.html;
      this.show_loading = false;
    }, (errorResponse) => {
      this.show_loading = false;
      this.tokenAvailable = false;
      this.error = this.commonservice.getErrorMessage(errorResponse);
    })
  }

  getTemplate(api_key,api_value,mem_state,template) {
    return new Promise((resolve, reject) => {
      this.apiService.getTemplate(api_key,api_value,mem_state,template).subscribe((data: any) => {
        resolve(data);
      }, (errorResponse) => {
        reject(errorResponse);   
      })
    });
  }

  showBenefit(code){
    this.actualBenefitList = this.commonservice.getBenefitList();
    if(this.actualBenefitList.find(bcode=>bcode.benefit_code === code)){
      return true;
    } else {
      return false;
    }
  }
 

  getBenefits(cid){
    this.apiService.getBenefitsPublic(cid).subscribe((benefits:any)=>{
      this.commonservice.setBenefitList(benefits.data);
      this.actualBenefitList = benefits.data;
      localStorage.setItem('benefit_list', JSON.stringify(benefits.data));
      this.show_loading = false;
    }, error=>{
      this.show_loading = false;
      this.error = this.commonservice.getErrorMessage(error);
    });
  }

  membershipAgtCalls(){ // old version of membership agreement calls BL
    window.scrollTo(0, 0);
    this.route.queryParams.subscribe(url => {
      this.token = url.etoken;
      this.tokenAvailable = true;
      this.show_loading = true;
      if (this.token) {
        this.getMemInfo(this.token);
        this.getTemplates('p_etoken',this.token);
      } else if(this.isLoggedIn) {
        this.callMemInfo();
      } else {
        this.router.navigate(["/login"]);
      }
  });
  }


}
