import { Component, OnInit, Inject } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute } from '@angular/router';
import { DOCUMENT } from '@angular/common';
import { CommonService } from './service/common.service';
import { HttpApiService } from './service/http-api.service';
import { environment } from '../environments/environment';
import { from } from 'rxjs';
import { CookieService } from 'ngx-cookie';
import { Idle, DEFAULT_INTERRUPTSOURCES } from '@ng-idle/core';
import { Keepalive } from '@ng-idle/keepalive';
import * as jQuery from 'jquery';
// import {TranslateService} from "@ngx-translate/core";
import {TranslateService} from "@ngx-translate/core";

declare var $: any;
declare let gtag: Function;

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent implements OnInit {
  title = 'Link2Wellness';
  isLoggedIn: boolean = false;
  sub: any;
  club_code = '';
  timedOut = false;
  inactive_timeout: number;
  isEnroll: boolean = false;
  isSpanish: boolean = false;
  constructor(
    @Inject(DOCUMENT) private document: Document,
    private route: ActivatedRoute,
    private router: Router,
    private commonService: CommonService,
    private httpApiService: HttpApiService,
    private idle: Idle,
    private keepalive: Keepalive,
    private _cookieService: CookieService,
    // private translate: TranslateService
  ) {    

    let ga_code = environment.ga_code;
    
      this.loadGoogleAnalytics(ga_code);
      this.router.events.subscribe(event => {
        if (event instanceof NavigationEnd) {
          this.isEnroll = (location.pathname.split('/').indexOf("enroll")>=0) || (location.pathname.split('/').indexOf("enroll_complete")>=0);
          if(ga_code) {
          gtag('config', ga_code, 
                {
                  'page_path': event.urlAfterRedirects,
				  'cookie_flags': 'secure'
                }
              );
          }
        }
      });
    
    this.commonService.loginEmitted$.subscribe((data) => {
      this.idle.watch();
      this.clientThemeSlection();
    });
    window.addEventListener('storage', this.storageChange.bind(this), false);
    // translate.setDefaultLang('en');
    // translate.use('en');
  }

  ngOnInit() {
    console.log("app");
    // if(!environment.is_subdomain) {
    //   var url = window.location.host.split('.');
    // }
    // else{
    //   var url = window.location.host.split('-');
    // }
    // if(url[0].toLowerCase() === 'www') {
    //   url.shift();
    // }
    // if(url[0].toLowerCase() == 'es') {
    //   console.log("es");
    //   console.log(url[0].toLowerCase());
    //   this.isSpanish = true;
    //   localStorage.setItem('isSpanish','true');
    //   this.translate.use(url[0].toLowerCase());
    // }
    // else {
    //   console.log("en");
    //   console.log(url[0].toLowerCase());
    //   this.isSpanish = false;
    //   localStorage.setItem('isSpanish','false');
    //   this.translate.use('en');
    // }
    this.clientThemeSlection();
    this.idle.setIdleName('session_handler');
    this.idle.setIdle(this.commonService.inactive_timeout * 60);
    this.idle.setInterrupts(DEFAULT_INTERRUPTSOURCES);
    this.idle.onIdleStart.subscribe(() => {
      if (new Date().getTime() + 60000 >= parseInt(localStorage.getItem('ng2Idle.session_handler.expiry'))) {
        this.timedOut = true;
        this.isLoggedIn = false;
        this.commonService.setSessionError(true);
        this.commonService.clearSession();
        window.localStorage.clear();
        if(document.getElementById('modal_btn')){
          document.getElementById('modal_btn').click();
        }
        if (this.router.url != 'login') {
          this.router.navigate(['login']);
        }
      }
    });

    // reset cookie expiry every minute
    this.keepalive.interval(60);
    this.keepalive.onPing.subscribe((response) => {
      this.commonService.updateExpiryTime();
    });
  }

  storageChange(event) {
    if (event.key === 'logged_in' && event.newValue === 'false' && this.router.url != '/login') {
      setTimeout(() => {
        this.router.navigate(['login']);
        this.commonService.emitLogin('');
      });
    }
    if (event.key === 'logged_in' && event.newValue === 'true' && this.router.url == '/login') {
      setTimeout(() => {
        this.router.navigate(['']);
        this.commonService.emitLogin('');
      });
    }

  }  

  loadGoogleAnalytics(trackingID) {
    let gaScript = document.createElement('script');
    gaScript.setAttribute('async', 'true');
    gaScript.setAttribute('src', `https://www.googletagmanager.com/gtag/js?id=${ trackingID }`);

    let gaScript2 = document.createElement('script');
    gaScript2.innerText = `window.dataLayer = window.dataLayer || [];function gtag(){dataLayer.push(arguments);}gtag(\'js\', new Date());`;
    
    document.getElementsByTagName("head")[0].appendChild(gaScript);
    document.getElementsByTagName("head")[0].appendChild(gaScript2);
  } 

  clientThemeSlection(){
   // this.isLoggedIn = this._cookieService.get('session_id') ? true : false;
    this.isLoggedIn = localStorage.getItem('session_id') ? true : false;
    this.club_code = localStorage.getItem('club_code');
    if (this.isLoggedIn && this.club_code) {
      let isThemeSet = false;
      environment.client.map((element) => {
        if (element.clubcode && element.clubcode.indexOf(this.club_code) >=0) {
          this.setClientTheme(element.theme_name);
          isThemeSet = true;
          return;
        }
      });
      if(!isThemeSet) {
        this.setClientTheme('default');
      }
    } else {
      this.selectClientTheme();
    }
  }

  setClientTheme(client) {
    this.commonService.setSelectedClient(client);
    this.httpApiService
      .getDataHttp('../assets/' + client + '/data.json')
      .subscribe((data) => {
        this.commonService.setBenefitContent(data);
        this.title = data[0].clientName;
        document.getElementById('appTitle').innerText = this.title ? this.title : "Link2Wellness";
      });
    let faviconUrl = '../assets/' + client + '/images/favicon.png';
    document.getElementById('appFavicon').setAttribute('href', faviconUrl);
    let cssUrl = client + '.css';
    let clientTheme = this.document.getElementById('client-theme');
    if (clientTheme) {
      clientTheme.setAttribute('href', cssUrl);
    } else {
      const head = this.document.getElementsByTagName('head')[0];
      const style = this.document.createElement('link');
      style.id = 'client-theme';
      style.rel = 'stylesheet';
      style.href = `${cssUrl}`;

      head.appendChild(style);
    }
  }
  selectClientTheme() {
    let basePath = location.pathname.split('/');
    if (
      basePath &&
      basePath.length > 1 &&
      this.isValidClient(basePath[1], 'subdomain')
    ) {
      environment.client.map((element) => {
        if (element.subdomain && element.subdomain.indexOf(basePath[1]) >=0) {
          localStorage.setItem('club_code', element.clubcode[0]);
          this.setClientTheme(element.theme_name);
          return;
        }
      });
    } else if (this.isValidClient(location.hostname, 'domain')) {
      environment.client.map((element) => {
        if (element.domain && element.domain.indexOf(location.hostname) >=0) {
        localStorage.setItem('club_code', element.clubcode[0]);
        this.setClientTheme(element.theme_name);
        return;
        }
        });
      
    } else {
      if(this.isSpanish) {
        localStorage.setItem('club_code', environment.default_spanish_clubcode);
      }
      else {
        localStorage.setItem('club_code', environment.default_clubcode);
      }
      this.setClientTheme(environment.default_theme);
    }
  }
  isValidClient(basePath, from) {
    let isValid = false;
    environment.client.map((element) => {
      if (element[from] && element[from].indexOf(basePath.toLowerCase()) >=0) {
        isValid = true;
        return true;
      }
    });
    if (isValid) {
      return true;
    } else {
      return false;
    }
  }

  ngOnDestroy() {
    this.sub.unsubscribe();
  }
}
