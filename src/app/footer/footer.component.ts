import { Component, OnInit, Input } from '@angular/core';
import { environment } from '../../environments/environment';
import { CommonService } from '../service/common.service';
import { CookieService } from 'ngx-cookie';
import { Router, NavigationEnd } from "@angular/router";

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.scss']
})
export class FooterComponent implements OnInit {
  @Input() club_code: any;
  year;
  sub: any;
  memInfoSub: any;
  environmentVars: any = environment;
  isLoggedIn : boolean = false;
  isCombinedUser: boolean;
  clientName: any;
  isEnroll: boolean = false;
  constructor(private commonService: CommonService, private _cookieService:CookieService, private router: Router) {
    this.commonService.clientChangeEmitted$.subscribe((data)=>{
      let benefitContent = this.commonService.getBenefitContent();
      if(benefitContent && benefitContent.length>0){
        this.clientName = this.commonService.getBenefitContent()[0].clientName;
      }
    });
    this.commonService.loginEmitted$.subscribe(data => {
      setTimeout(() => {
        //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
         this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
      });
    });
    //this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
     this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
    this.sub = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.isCombinedUser = false;
      }
    });
    this.memInfoSub = this.commonService.memInfoResponseEmitted$.subscribe(data => {
      this.isCombinedUser = data;
    });
  }

  ngOnInit(): void {
    this.isEnroll = (location.pathname.split('/').indexOf("enroll")>=0) || (location.pathname.split('/').indexOf("enroll_complete")>=0);
    let date = new Date();
    this.year = date.getFullYear();
    let benefitContent = this.commonService.getBenefitContent();
    if(benefitContent && benefitContent.length>0){
      this.clientName = this.commonService.getBenefitContent()[0].clientName;
    }
  }

  isCombinedMemberCardPage() {
    if(!this.isLoggedIn && this.isCombinedUser && window.location.href.indexOf('membership_card') >=0) {
      return true;
    } else {
      return false;
    }    
  }

  ngOnDestroy() {
    this.memInfoSub.unsubscribe();
  }

}
