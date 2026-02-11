import { Component, OnInit } from '@angular/core';
import { HttpApiService } from '../service/http-api.service';
import { environment } from '../../environments/environment';
import { CookieService } from 'ngx-cookie';
import { CommonService } from '../service/common.service';
import { TranslationService } from '../service/translation.service';

@Component({
  selector: 'app-privacy',
  templateUrl: './privacy.component.html',
  styleUrls: ['./privacy.component.scss']
})
export class PrivacyComponent implements OnInit {

  links: any[] = [];
  envVars: any = environment;
  programName : string = '';
  phoneNumber : string = '';
  entity: string = '';
  addr1: string = '';
  addr2: string = '';
  city: string = '';
  state: string = '';
  zip: string = '';
  email: string = '';
  show_data: boolean;
  showLoader: boolean;
  isLoggedIn = false;
  client;
  pageHTML = '';

  constructor(private apiService: HttpApiService, private _cookieService:CookieService, private commonService: CommonService,private translationService: TranslationService) {
    //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
    this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
    this.client = this.commonService.getSelectedClient();
  }

  ngOnInit() {
    // var url = localStorage.getItem('isSpanish');
    var lang = localStorage.getItem('lang');
    this.translationService.language$.subscribe(lang => {
      this.updateBreadcrumbLinks();
      window.scrollTo(0, 0);
      if(this.isLoggedIn) {
        this.getTemplate('p_customer_id',localStorage.getItem("customer_id"));
      } else {
        this.getTemplate('p_club_code',localStorage.getItem("club_code"));
      }
    });
    this.updateBreadcrumbLinks();

    // if(url == 'true') {
    //   this.links = [{name: 'Inicio', url: ""}, {name: 'POLÍTICA DE PRIVACIDAD'}];
    // }
    // else {
    //   this.links = [{name: 'HOME', url: ''}, {name:  'PRIVACY POLICY'}];
    // }
    window.scrollTo(0, 0);
    if(this.isLoggedIn) {
      this.getTemplate('p_customer_id',localStorage.getItem("customer_id"));
    } else {
      this.getTemplate('p_club_code',localStorage.getItem("club_code"));
    }
    // if(this.isLoggedIn) {
    //   this.showLoader = true;
    //   this.apiService.agreementOffer(localStorage.getItem("customer_id")).subscribe((response: any) => {
    //     this.showLoader = false;
    //     this.setData(response);
    //   }, (errorResponse) => {
    //     this.showLoader = false;
    //   });
    // } else {
    //   this.showLoader = true;
    //   this.apiService.getPrivacyTermsData(localStorage.getItem('club_code')).subscribe((response: any) => {
    //     this.showLoader = false;
    //     this.setData(response);
    //   }, (errorResponse) => {
    //     this.showLoader = false;
    //   });
    // }
  }

  setData(response) {
    this.show_data = true;
    this.programName = response.data.product_name;
    this.phoneNumber = response.data.cs_nbr;
    this.entity = response.data.entity;
    this.addr1 = response.data.correspondence_addr1;
    this.addr2 = response.data.correspondence_addr2;
    this.city = response.data.correspondence_city;
    this.state = response.data.correspondence_state;
    this.zip = response.data.correspondence_zip;
    this.email = response.data.correspondence_email;
  }

  scrollContentToView(e) {
    let index = e.target.className.replace("index-","");
    document.getElementsByClassName("privacy_section" + index)[0].scrollIntoView();
  }
  updateBreadcrumbLinks(){
    this.links = [
      { name: this.translationService.translate('bread_crumbs.home'), url: '' },
      { name: this.translationService.translate('bread_crumbs.privacy'), url: '/privacy' },
    ];
    
  }


  getTemplate(api_key,api_value) {
    this.showLoader = true;
    this.apiService.getTemplate(api_key,api_value,'','pp').subscribe((data: any) => {
      this.commonService.setTemplateStyle(data.content.css);
      this.pageHTML = data.content.html;
      this.showLoader = false;
      setTimeout(()=>{
        var elements = document.querySelectorAll(".toc-wrap li");
        for (var i = 0; i < elements.length; i++) {
          elements[i].addEventListener('click', this.scrollContentToView);
        }
      });
    }, (errorResponse) => {
        this.showLoader = false;
    })
  }


}
