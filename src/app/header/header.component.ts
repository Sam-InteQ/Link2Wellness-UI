import { Component, OnInit, Input } from '@angular/core';
import { environment } from '../../environments/environment';
import { Router, NavigationEnd } from "@angular/router";
import { CommonService} from '../service/common.service';
import { CookieService } from 'ngx-cookie';
import * as jQuery from 'jquery';
import { TranslationService } from '../service/translation.service';

declare const $: any;
@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit {
  @Input() club_code: any;
  is_selected: boolean = false;
  is_sub_menu_visible : boolean = false;
  sub: any;
  is_logged_in : boolean = false;
  isHomePage = true;
  languages: any;
  environmentVars: any = environment;
  sel_benefit: string = 'BENEFITS';
  isCombinedUser: boolean;
  isLoggedIn : boolean = false;
  name;
  isEnroll: boolean = true;
  primaryLogoPath = '';
  lang = 'es';
  memInfoSub: any;
  isSpanish: boolean = false;
  is_sso: boolean;
  benefitList = [];
  is_single_benefit;
  telemed_val_ad;
  singleBenefitPath: string = '';

  constructor(private router: Router, private commonService: CommonService, private _cookieService:CookieService,private translationService:TranslationService) {
    router.events.subscribe(event => {

      if (event instanceof NavigationEnd ) {
        if((event.url == '/') || (event.url == '/home')){
          this.isHomePage = true;
        } else {
          this.isHomePage = false;
        }
      }
    });
    this.telemed_val_ad =  localStorage.getItem("TELEMED_VAL_AD");

    this.commonService.isCombinedUserEmitted$.subscribe(data => {
      this.telemed_val_ad =  localStorage.getItem("TELEMED_VAL_AD");
      if(localStorage.getItem('is_combined_user') && localStorage.getItem('is_combined_user') == 'true') {
          this.isCombinedUser = true;
      }else if(localStorage.getItem('is_combined_user') && localStorage.getItem('is_combined_user') == 'false'){
          this.isCombinedUser = false;
      }
    })

    this.commonService.isSSOEmitted$.subscribe(data => {
      if(localStorage.getItem('is_sso') && localStorage.getItem('is_sso') == 'true')  {
        this.is_sso = true;
      } else if(localStorage.getItem('is_sso') && localStorage.getItem('is_sso') == 'false') {
        this.is_sso = false;
      } else if(!localStorage.getItem('is_sso')) {
        this.is_sso = data;
      }    
    })

    this.commonService.isSingleBenefitEmitted$.subscribe(data => {
      if(localStorage.getItem('is_single_benefit') && localStorage.getItem('is_single_benefit') == 'true') {
        this.is_single_benefit = true;
      } else if(localStorage.getItem('is_single_benefit') && localStorage.getItem('is_single_benefit') == 'false') {
        this.is_single_benefit = false;
      } else if(!localStorage.getItem('is_single_benefit')) {
        this.is_single_benefit = data;
      }

      this.benefitList =  JSON.parse(localStorage.getItem('benefit_list'))
      if(this.is_single_benefit?.toString() == 'true') {
        this.singleBenefitPath = this.environmentVars.benefitsRoutes?.find(ben => ben.benefit_code === this.benefitList[0]?.benefit_code)?.path
      }
    })

    this.sub = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        setTimeout(() => {
          this.setSelectedBenefit();
        });
        // this.isCombinedUser = false;
      }
    });
    
    this.commonService.loginEmitted$.subscribe(data => {
      setTimeout(() => {
        //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
        this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
        let mem = this.commonService.getSelectedMembership();
        this.name = mem ? mem.fname + ' ' + mem.lname : '';
        this.primaryLogoPath = '../../assets/' + this.commonService.getSelectedClient() + '/images/L2W_Logo.png';
      });      
    });
  this.commonService.memberDetailsChangeEmitted$.subscribe(()=>{
    let mem = this.commonService.getSelectedMembership();
        this.name = mem ? mem.fname + ' ' + mem.lname : '';
  });
    //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
    this.isLoggedIn = localStorage.getItem('session_id') ? true : false;

    this.memInfoSub = this.commonService.memInfoResponseEmitted$.subscribe(data => {
      this.isCombinedUser = data;
    });

    

  }

  ngOnInit(): void {
    var url = localStorage.getItem('isSpanish');
    if(url == 'true') {
      this.isSpanish = true;
    }
    else {
      this.isSpanish = false;
    }
    let mem = this.commonService.getSelectedMembership();
    this.name = mem ? mem.fname + ' ' + mem.lname : '';
    this.primaryLogoPath = '../../assets/' + this.commonService.getSelectedClient() + '/images/L2W_Logo.png';

    //Check if there is only one benefit
    this.is_single_benefit =  localStorage.getItem('is_single_benefit')
    this.benefitList =  JSON.parse(localStorage.getItem('benefit_list'))
    if(this.is_single_benefit?.toString() == 'true') {
      this.singleBenefitPath = this.environmentVars.benefitsRoutes?.find(ben => ben.benefit_code === this.benefitList[0]?.benefit_code)?.path
    }
    this.lang = localStorage.getItem('lang');
    this.translationService.language$.subscribe(lang => {
      this.lang = localStorage.getItem('lang');

    });
  }

  ngAfterViewInit() {
    this.setSelectedBenefit();
  }
  get buttonText(): string {
    const currentLang = this.translationService.getCurrentLanguage();
    console.log(`Current language: ${currentLang}`); // Debug log
    return currentLang === 'en' ? 'ESPAÑOL' : 'ENGLISH';
  }
  switchLanguage(){
    const newLang = this.translationService.getCurrentLanguage() === 'en' ? 'es' : 'en';
    console.log(`Switching language to: ${newLang}`); // Debug log
    this.translationService.setLanguage(newLang);
  }


  isCombinedMemberCardPage() {
    if(!this.isLoggedIn && this.isCombinedUser && window.location.href.indexOf('membership_card') >=0) {
      return true;
    } else {
      return false;
    }    
  }

  isbenefitCodeAvailable(code){
    let b_codes = [];
    b_codes = this.commonService.getBenefitList();
    return b_codes.find(b => b.benefit_code === code);
  }


  setSelectedBenefit() {
    let selectedBenefitEle = $(".treeview-sub-menu a.current");
    if(selectedBenefitEle.length > 0) {
      this.sel_benefit =  selectedBenefitEle.text();
    } else {
      this.sel_benefit = 'BENEFITS';
    }
  }

  toggleSideNav() {
    this.is_selected = !this.is_selected;
    this.commonService.setMenuToggleValue(this.is_selected);
  }
  toggleSubMenu() {
    this.is_sub_menu_visible = !this.is_sub_menu_visible;
  }

  signoutSubmit(){
    this.commonService.clearSession();
    this.commonService.setBenefitContent({});
    this.router.navigate(['login']);
  }

  showBenefit(code){
    if(this.isLoggedIn){
      let ben = this.commonService.getBenefitList();
      if(ben.find(bcode=>bcode.benefit_code === code)){
        return true;
      } else {
        return false
      }
    }else{
      return true;
    }
  }

  translate() {
    let language = document.getElementById('lang');
    this.lang = language.innerHTML;
    if(this.lang == 'English') {
      this.lang = 'en'
    }
    else {
      this.lang = 'es';
    }

    if(!this.environmentVars.is_subdomain) {
      var url = window.location.host.split('.');
    }
    else{
      var url = window.location.host.split('-');
    }
    if(url[0].toLowerCase() === 'www') {
      url.shift();
    }
    console.log(url);
    if(url[0].toLowerCase() != this.lang && this.lang != 'en') {

      if(!this.environmentVars.is_subdomain) {
        let path = url.join('.');
        window.location.host = `${this.lang}.${path}`;
      }
      else {
        let path = url.join('-');
        window.location.host = `${this.lang}-${path}`;
      }

    }
    else if(this.lang == 'en'){
      url.shift();
      let path;
      if(!this.environmentVars.is_subdomain) {
        path = url.join('.');
      }
      else {
        path = url.join('-');
      }
      window.location.host = `${path}`;
    }
  }

  ngOnDestroy() {
    //this.sub.unsubscribe();
    this.memInfoSub.unsubscribe();
  }

}
