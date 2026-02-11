import { Component, OnInit } from '@angular/core';
import { CookieService } from 'ngx-cookie';
import { CommonService } from '../service/common.service';
import { environment } from '../../environments/environment';
import { HttpApiService } from '../service/http-api.service';
import { TranslationService } from '../service/translation.service';


@Component({
  selector: 'app-faq',
  templateUrl: './faq.component.html',
  styleUrls: ['./faq.component.scss']
})
export class FaqComponent implements OnInit {

  links: any[] = [];
  benefit_package: string;
  isLoggedIn : boolean = false;
  environmentVars: any = environment;
  showLoader: boolean;
  email: string = '';
  error_msg: string;
  show_error_msg: boolean;
  phone_number;
  phonenum_param = {'phonenum_value': ''};
  club_code: any;
  isTelemed:any;
  telemed_val_ad;
  constructor(private _cookieService:CookieService, public commonService: CommonService, private apiService: HttpApiService,private translationService: TranslationService) {
    this.commonService.loginEmitted$.subscribe(data => {
      //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
      this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
      this.benefit_package = this.commonService.getSelectedMembership().club_code;
    });
    //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
    this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
  }

  ngOnInit() {
    if(this.isLoggedIn){
      this.isTelemed = JSON.parse(localStorage.getItem('benefit_list')).some(benefit => benefit.benefit_code === 'TMED6');
    }

    // var url = localStorage.getItem('isSpanish');
    var lang = localStorage.getItem('lang');
    this.telemed_val_ad =  localStorage.getItem("TELEMED_VAL_AD");
    this.club_code = localStorage.getItem("club_code");
    this.translationService.language$.subscribe(lang => {
      this.updateBreadcrumbLinks();
    });
    this.updateBreadcrumbLinks(); 

    // if(url == 'true') {
    //   this.links = [{name: 'Inicio', url: ""}, {name: 'Preguntas frecuentes'}];
    // }
    // else {
    //   this.links =  [{name: 'HOME', url: ""}, {name: 'FAQs'}];
    // }
    window.scrollTo(0, 0);
    if(this.isLoggedIn) {
      this.showLoader = true;
      this.apiService.agreementOffer(localStorage.getItem("customer_id")).subscribe((response: any) => {
        this.showLoader = false;
        this.email = response.data.correspondence_email;
        this.phone_number = response.data.cs_nbr;
        this.phonenum_param.phonenum_value = this.phone_number;
      }, (errorResponse) => {
        this.showLoader = false;
      });
    } else {
      this.showLoader = true;
      this.apiService.getPrivacyTermsData(localStorage.getItem('club_code')).subscribe((response: any) => {
        this.showLoader = false;
        this.apiSuccessDatamapping(response);
      }, (errorResponse) => {
        this.showLoader = false;
        this.showErrorMessage(
          this.commonService.getErrorMessage(errorResponse)
        );
      });
    }
    this.benefit_package = this.commonService.getSelectedMembership() ? this.commonService.getSelectedMembership().club_code : null;
  }
  apiSuccessDatamapping(response){
    this.email = response.data.correspondence_email;
    this.phone_number = response.data.cs_nbr;
    this.phonenum_param.phonenum_value = this.phone_number;
  }
  updateBreadcrumbLinks(){
    this.links = [
      { name: this.translationService.translate('bread_crumbs.home'), url: '' },
      { name: this.translationService.translate('bread_crumbs.faq'), url: '/faq' },
    ];
    console.log(this.links);
    
  }


  showErrorMessage(message) {
    this.error_msg = message;
    this.show_error_msg = true;
    window.scrollTo(0, 0);
  }

}
