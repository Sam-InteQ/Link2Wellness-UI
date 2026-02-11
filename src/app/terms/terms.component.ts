import { Component, OnInit } from '@angular/core';
import { HttpApiService } from '../service/http-api.service';
import { environment } from '../../environments/environment';
import { CookieService } from 'ngx-cookie';
import { CommonService } from '../service/common.service';
import { TranslationService } from '../service/translation.service';


@Component({
  selector: 'app-terms',
  templateUrl: './terms.component.html',
  styleUrls: ['./terms.component.scss']
})
export class TermsComponent implements OnInit {

  envVars: any = environment;
  links: any[] = [];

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

  constructor(private apiService: HttpApiService, private _cookieService:CookieService, private commonService: CommonService,public translationService: TranslationService) {
    //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
    this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
    this.client = this.commonService.getSelectedClient();
  }

  ngOnInit() {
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

    window.scrollTo(0, 0);
    if(this.isLoggedIn) {
      this.getTemplate('p_customer_id',localStorage.getItem("customer_id"));
    } else {
      this.getTemplate('p_club_code',localStorage.getItem("club_code"));
    }
    
  }

  updateBreadcrumbLinks(){
    this.links = [
      { name: this.translationService.translate('bread_crumbs.home'), url: '' },
      { name: this.translationService.translate('bread_crumbs.terms'), url: '/terms' },
    ];
    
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

  getTemplate(api_key,api_value) {
    this.showLoader = true;
    this.apiService.getTemplate(api_key,api_value,'','terms').subscribe((data: any) => {
      this.commonService.setTemplateStyle(data.content.css);
      this.pageHTML = data.content.html;
      this.showLoader = false;
    }, (errorResponse) => {
        this.showLoader = false;
    })
  }

}
