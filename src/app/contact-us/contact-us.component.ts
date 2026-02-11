import { Component, OnInit, HostListener } from '@angular/core';
import { HttpApiService } from '../service/http-api.service';
import { environment } from '../../environments/environment';
import { CommonService } from '../service/common.service';
import { CookieService } from 'ngx-cookie';
import { TranslationService } from '../service/translation.service';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrls: ['./contact-us.component.scss']
})
export class ContactUsComponent implements OnInit {

  envVars: any = environment;
  links: any[] = [];
  showLoader: boolean;
  error_msg: string;
  show_error_msg: boolean;
  email;
  clientName;
  client;
  isLoggedIn = false;
  addr1: string = '';
  addr2: string = '';
  city: string = '';
  state: string = '';
  zip: string = '';
  entity = '';
  phonenumber: string = '';
  product: string = '';
  phonenum_param = {'phonenum_value': ''};

  constructor(private apiService: HttpApiService, private commonservice: CommonService, private _cookieService:CookieService ,private translationService: TranslationService) {
    this.commonservice.clientChangeEmitted$.subscribe((data)=>{
      let benefitContent = this.commonservice.getBenefitContent();
      if(benefitContent && benefitContent.length>0){
        this.clientName = this.commonservice.getBenefitContent()[0].clientName;
      }
    });
    //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
    this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
    this.client = this.commonservice.getSelectedClient();
  }

  ngOnInit() {
    window.scrollTo(0, 0);
    // var url = localStorage.getItem('isSpanish');
    var lang = localStorage.getItem('lang');
    
    let benefitContent = this.commonservice.getBenefitContent();
    if(benefitContent && benefitContent.length>0){
      this.clientName = this.commonservice.getBenefitContent()[0].clientName;
    }
    this.translationService.language$.subscribe(lang => {
      this.updateBreadcrumbLinks();
    });
    this.updateBreadcrumbLinks(); 

    // if(url == 'true') {
    //   this.links = [{name: 'Inicio', url: ""}, {name:  'Contáctenos'}];
    // }
    // else {
    //   this.links = [{name: 'HOME', url: ""}, {name:  'CONTACT US'}];
    // }
    if(this.isLoggedIn) {
      this.showLoader = true;
      this.apiService.agreementOffer(localStorage.getItem("customer_id")).subscribe((response: any) => {
        this.showLoader = false;
        this.apiSuccessDatamapping(response);
      }, (errorResponse) => {
        this.showLoader = false;
        this.showErrorMessage(
          this.commonservice.getErrorMessage(errorResponse)
        );
      });
    } else {
      this.showLoader = true;
      this.apiService.getPrivacyTermsData(localStorage.getItem('club_code')).subscribe((response: any) => {
        this.showLoader = false;
        this.apiSuccessDatamapping(response);
      }, (errorResponse) => {
        this.showLoader = false;
        this.showErrorMessage(
          this.commonservice.getErrorMessage(errorResponse)
        );
      });
    }
  }
  updateBreadcrumbLinks(){
    this.links = [
      { name: this.translationService.translate('bread_crumbs.home'), url: '' },
      { name: this.translationService.translate('bread_crumbs.contactUs'), url: '/contact-us' },
    ];
    console.log(this.links);
    
  }


  apiSuccessDatamapping(response){
    this.email = response.data.correspondence_email;
    this.addr1 = response.data.correspondence_addr1;
    this.addr2 = response.data.correspondence_addr2;
    this.city = response.data.correspondence_city;
    this.state = response.data.correspondence_state;
    this.zip = response.data.correspondence_zip;
    this.phonenumber = response.data.cs_nbr;
    this.entity = response.data.entity;
    this.product = response.data.product_name;
    this.phonenum_param.phonenum_value = this.phonenumber;
  }

  showErrorMessage(message) {
    this.error_msg = message;
    this.show_error_msg = true;
    window.scrollTo(0, 0);
  }

  @HostListener("document:click", ["$event"])
  clickout(event) {
    this.show_error_msg = false;
    this.error_msg = '';
  }

}
