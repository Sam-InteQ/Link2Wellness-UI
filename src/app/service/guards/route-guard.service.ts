import { Injectable } from '@angular/core';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot }  from '@angular/router';
import { CookieService } from 'ngx-cookie';

@Injectable({
  providedIn: 'root'
})
export class RouteGuardService {

  constructor(private router: Router, private _cookieService:CookieService) { }

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    let url: string = state.url;
    return this.checkLogin(url);
  }

  //Prevent navigating to login if user is already logged in
  checkLogin(url: string): boolean {
    //if (this._cookieService.get('session_id')) {
   
    if (localStorage.getItem('session_id')) {
      this.router.navigate(['']);
      return false; 
    }
    return true;
  }

}
