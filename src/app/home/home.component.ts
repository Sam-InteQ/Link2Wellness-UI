import { Component, OnInit, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from '../service/common.service';
import { CookieService } from 'ngx-cookie';
import { environment } from '../../environments/environment';
import * as jQuery from 'jquery';
import { OwlOptions } from 'ngx-owl-carousel-o';
import { TranslateCompiler } from '@ngx-translate/core';
import { TranslationService } from '../service/translation.service';


declare var $: any;
@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  // @ViewChild('owlElement') owlElement: OwlCarousel;

  current_slide_index : number = 0;
  prev_slide_index : number;
  images: any;
  singleBenefitPath: string = '';
  bannerList: any;
  lang;
  bannerListEnglish = [
    {
      "title": "Telemedicine",
      "iconClass": "icon-Gym",
      "content": "Making great care more accessible."
    },
    {
        "title": "Discounts on Prescriptions",
        "iconClass": "icon-Grocery",
        "content": "Access to a nationwide network of pharmacies."
    },
    {
        "title": "Save on Wellness Purchases",
        "iconClass": "icon-Savings",
        "content": "such as over-the-counter medicines, vitamins and more."
    }
       
  ];
  bannerListSpanish = [
    {
      "title": "Telemedicina",
      "iconClass": "icon-Gym",
      "content": "Hacer que los cuidados sean más accesibles."
    },
    {
        "title": "Descuentos en recetas",
        "iconClass": "icon-Grocery",
        "content": "Acceso a una red nacional de farmacias."
    },
    {
        "title": "Ahorre en compras de bienestar",
        "iconClass": "icon-Savings",
        "content": "como medicamentos de venta libre, vitaminas y más."
    }
       
  ];
  isLoggedIn : boolean = false;
  clientContent: any;
  benefitList = [];
  isSpanish : boolean = false;
  environmentVars: any = environment;
  home_slider = {loop:true,items: 1, dots: true, nav: true, autoplay:true,
    autoplayTimeout:5000, autoplayHoverPause:true};

    customOptions: OwlOptions = {
      loop: true,
      autoplay:true,
      autoplayTimeout:5000,
      autoplayHoverPause:true,
      mouseDrag: true,
      touchDrag: true,
      pullDrag: true,
      dots: true,
      nav: true,
      responsive: {
        0: {
          items: 1
        },
        400: {
          items: 1
        },
        740: {
          items: 1
        },
        940: {
          items: 1
        }
      },
    }


  constructor(private _cookieService:CookieService, public commonService: CommonService, private router: Router,private translationService: TranslationService) {
    this.commonService.loginEmitted$.subscribe(data => {
      //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
       this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
    });
    //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
     this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
    this.commonService.clientChangeEmitted$.subscribe(data => {
      this.clientContent = this.commonService.getBenefitContent();
      //this.bannerList = this.clientContent && this.clientContent.length>0 ? this.clientContent[0]['banner'] : [];
      this.benefitList =  this.commonService.getBenefitList();
    });

    let logged_in = localStorage.getItem('logged_in');

    if(!logged_in || logged_in == 'false') {
      this.commonService.emitIsSSO('false');
    }
  }

  ngOnInit() {
    window.scrollTo(0, 0);
    var url = localStorage.getItem('isSpanish');
    if(url == 'true') {
      this.bannerList = this.bannerListSpanish;
      this.isSpanish = true;
    }
    else {
      this.bannerList = this.bannerListEnglish;
      this.isSpanish = false;
    }
    this.clientContent = this.commonService.getBenefitContent();
   setTimeout(()=>{
    this.benefitList =  this.commonService.getBenefitList();

    //this.bannerList = this.clientContent && this.clientContent.length>0 ? this.clientContent[0]['banner'] : [];
   },500);
   this.translationService.language$.subscribe(lang => {
    this.setBannerList();
  });
  this.setBannerList();

  }

  // ngAfterViewInit() {
  //   setTimeout(() => {
  //     this.owlElement.refresh();  
  //   },500);   
  // }

  login(){
    this.commonService.emitLogin('CODE');
  }

  getBenefitLength(){
    // let bList = this.commonService.getBenefitList();
    let bList = this.environmentVars.benefits;
    if(this.isLoggedIn){
      if(bList && bList.length === 4){
        // len = 7 and 9
        return true;
      } else {
        return false;
      }
    } else{
      return false;
    }
  }

  showBenefit(code){
    if(this.isLoggedIn){
      let ben = this.commonService.getBenefitList();
      if(ben.find(bcode=>bcode.benefit_code === code)){
        return true;
      } else {
        return false
      }
    }
  }
  setBannerList(){
    this.lang = localStorage.getItem('lang');
    if(this.lang == 'es'){
      this.bannerList = this.bannerListSpanish;

      // this.refreshCarousel();
    }else{
      this.bannerList = this.bannerListEnglish;
      // this.refreshCarousel();
    }
  }


  showcoreBenefit(code) {
    if(!this.isLoggedIn || this.isLoggedIn && this.showBenefit(code)) {
      return true;
    }
    else {
      return false;
    }
  }

  getSliderIcon(index){
    return 'img_slider' + index + '_icon';
  }
  getSliderImage(index){
    if(!this.isSpanish) 
    return 'img_slider' + index ;
    else
    return 'spanish_img_slider' + index ;
  }   
}
