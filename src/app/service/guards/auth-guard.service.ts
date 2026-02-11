import { Injectable } from '@angular/core';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot }  from '@angular/router';
import { CookieService } from 'ngx-cookie';
import { CommonService } from '../../service/common.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuardService {

  constructor(private router: Router, private _cookieService:CookieService, private commonservice: CommonService) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    let url: string = state.url;
    return this.checkLogin(url);
  }

  /**
   * Check whether user is logged in
   */
  checkLogin(url: string): boolean {
    //if(this._cookieService.get('session_id')) {
    if(localStorage.getItem('session_id')) {
      return true;
    } else {
      this.commonservice.setRefUrl(url);
      this.router.navigate(['login']);
      return false;
    }
  }

}
