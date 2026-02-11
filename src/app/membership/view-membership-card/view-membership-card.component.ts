import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CookieService } from 'ngx-cookie';
import { HttpApiService } from '../../service/http-api.service';
import { HttpClient } from '@angular/common/http';
import { CommonService } from "./../../service/common.service";
import { environment } from 'src/environments/environment';
import { TranslationService } from 'src/app/service/translation.service';

@Component({
  selector: 'app-view-membership-card',
  templateUrl: './view-membership-card.component.html',
  styleUrls: ['./view-membership-card.component.scss']
})
export class ViewMembershipCardComponent implements OnInit {

  tokenAvailable: boolean = false;
  isLoggedIn: boolean = false;
  show_loading: boolean = false;
  combined_user: boolean;
  token = ''
  agreementData;
  offer_code;
  customer_id;
  member_id;
  first_name;
  last_name;
  error: string;
  material_code;
  web_domain;
  isSpanish: boolean = false;
  phonenum_param = {'phonenum_value': ''};
  phonenumber: string = '';
  rxId;
  isTelemed:any;
  lang;

  constructor(private commonservice: CommonService, private _cookieService: CookieService, protected route: ActivatedRoute, private apiService: HttpApiService,private translationService:TranslationService) { }

  ngOnInit(): void {
    // this.offer_code = localStorage.getItem('offer_code');
    
    this.isTelemed = JSON.parse(localStorage.getItem('benefit_list')).some(benefit => benefit.benefit_code === 'TMED6');
    this.SpanishOrEnglish();
    // if(url == 'true') {
    //   this.isSpanish = true;
    // }
    // else {
    //   this.isSpanish = false;
    // }
    //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
     this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
    this.customer_id = localStorage.getItem('customer_id');
    this.token = this.route.snapshot.queryParams.etoken;
    if(this.token && !this.isLoggedIn) {
      this.validateToken();
      this.tokenAvailable = true;
    } else if(this.isLoggedIn) {
      this.getMemInfo(this.customer_id);
      this.getAgreements(this.customer_id);
      this.tokenAvailable = true;
    } else {
      this.tokenAvailable = false;
    }    

    this.translationService.language$.subscribe(lang => {
      this.SpanishOrEnglish();
    });
  }

  validateToken() {    
    this.show_loading = true;
    this.apiService.validatePwResetToken(this.token).subscribe((tokenData: any) => {
      this.show_loading = false;
      this.customer_id = tokenData.data.customer_id; 
      // this.getMemInfo(this.customer_id); 
      this.getAgreements(this.customer_id);
    }, errorResponse => {
        this.show_loading = false;
        this.error = this.commonservice.getErrorMessage(errorResponse)
    });
  }

  getAgreements(customer_id) {
    this.show_loading = true;
    this.customer_id = localStorage.getItem('customer_id') || customer_id;
    this.apiService.agreementOffer(this.customer_id).subscribe((agreeData: any) => {
      this.agreementData = agreeData.data;
      this.material_code = this.agreementData.material_code;
      this.web_domain = this.agreementData.web_domain;
      this.phonenumber = this.agreementData.cs_nbr;
      this.rxId = this.agreementData.member_phone;
      this.phonenum_param.phonenum_value = this.phonenumber;
      this.member_id = this.agreementData.alt_member_club_id;
      this.first_name = this.agreementData.member_first_name ? this.agreementData.member_first_name.toLowerCase() : "";
      this.last_name = this.agreementData.member_last_name ? this.agreementData.member_last_name.toLowerCase() : "";
      this.show_loading = false;       
    }, errorResponse => {
      this.show_loading = false;
      this.error = this.commonservice.getErrorMessage(errorResponse)
    });
  }

  getMemInfo(customer_id, ) {
    this.show_loading = true;
    this.apiService.getMemInfo(customer_id).subscribe((agreeData: any) => {
      this.show_loading = false;
      this.error = '';
      this.combined_user = environment.club_codes.indexOf(agreeData.data.club_code) >=0 ? true : false;
      if(!this.isLoggedIn) {
        this.commonservice.emitMemInfoResponse(this.combined_user);
      }
    },
    errorResponse => {
      this.show_loading = false;
      this.error = this.commonservice.getErrorMessage(errorResponse)
    });
  }

  ngAfterViewInit() {
    window.onafterprint = function () {
      document.getElementsByTagName('body')[0].className = document.getElementsByTagName('body')[0].className.replace('print', '');
    }
  }
  print() {
    document.getElementsByTagName('body')[0].className += ' print';
    window.print();
  }

  SpanishOrEnglish(){
    var lang = localStorage.getItem('lang');
    if(lang == 'es') {
      this.isSpanish = true;
    }
    else {
      this.isSpanish = false;
    }
  }

}
