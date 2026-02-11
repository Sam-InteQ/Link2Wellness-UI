import { Injectable } from '@angular/core';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot }  from '@angular/router';
import { CookieService } from 'ngx-cookie';
import { CommonService } from '../../service/common.service';

@Injectable({
  providedIn: 'root'
})
export class AccessGuardService {

  constructor(private router: Router, private _cookieService:CookieService, private commonservice: CommonService) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    let url: string = state.url;
    return this.checkBenefitsAccess(route,url);
  }
  
  checkBenefitsAccess(route ,url: string): boolean {
    let ben = JSON.parse(localStorage.getItem('benefit_list'));
      if((ben) && ben.find(bcode=>bcode.benefit_code === route.data.ben_code)){
        return true;
      } 
      else {
        this.router.navigate(['home']);
        return false;
      }
    
  }
}




