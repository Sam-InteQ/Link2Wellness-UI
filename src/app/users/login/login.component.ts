import { Component, OnInit, HostListener } from '@angular/core';
import { Router, NavigationEnd, ActivatedRoute, NavigationStart } from "@angular/router";
import { CookieService, CookieOptions } from "ngx-cookie";
import { CommonService } from "../../service/common.service";
import { environment } from "../../../environments/environment";
import { HttpApiService } from "../../service/http-api.service";
import { TranslationService } from 'src/app/service/translation.service';


@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  login_data: any = {};
  cookie_options: CookieOptions = {
    secure: environment.cookieOptions.secure,
  };
  show_email_error: boolean = false;
  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  success_msg: string = "";
  form_submitted: boolean;
  is_logged_in: boolean = false;
  prompt_msg: string;
  links: any[] = [];
  ref_url: string;
  // url;
  lang;
  is_sso:boolean;
  is_single_benefit;

  benefitList = [];
  isSingleBenefit: boolean;
  singleBenefitPath: string = '';
  environmentVars: any = environment;

  constructor(
    private apiService: HttpApiService,
    private _cookieService: CookieService,
    private commonservice: CommonService,
    private router: Router,
    private route: ActivatedRoute,
    private translationService: TranslationService

  ) {
    window.scrollTo(0, 0);
    this.commonservice.isSSOEmitted$.subscribe(data => {
      if(localStorage.getItem('is_sso') && localStorage.getItem('is_sso') == 'true') 
          this.is_sso = true;
        else if(localStorage.getItem('is_sso') && localStorage.getItem('is_sso') == 'false')
          this.is_sso = false;
          else if(!localStorage.getItem('is_sso'))
            this.is_sso = data;
    });

    this.commonservice.isSingleBenefitEmitted$.subscribe(data => {
      if(localStorage.getItem('is_single_benefit') && localStorage.getItem('is_single_benefit') == 'true') 
          this.is_single_benefit = true;
        else if(localStorage.getItem('is_single_benefit') && localStorage.getItem('is_single_benefit') == 'false')
          this.is_single_benefit = false;
          else if(!localStorage.getItem('is_single_benefit'))
            this.is_single_benefit = data;
    })

    let logged_in = localStorage.getItem('logged_in');

    if(!logged_in || logged_in == 'false') {
      this.commonservice.emitIsSSO('false');
    }
  }

  ngOnInit() {
    this.ref_url = this.commonservice.ref_url ? this.commonservice.ref_url : "/home";
    this.commonservice.clearRefUrl();
    this.error_msg = this.commonservice.getSessionError();
    if(this.error_msg) {
      this.show_error_msg = true;
    }
    this.lang = localStorage.getItem('lang');
    this.translationService.language$.subscribe(lang => {
      this.updateBreadcrumbLinks();
      this.lang = localStorage.getItem('lang');
    });
    this.updateBreadcrumbLinks(); 

    this.route.queryParams.subscribe(url => {
      this.login_data.email =  url.login;
    });
    
    if(this.commonservice.invalidTokenMsg){
      this.showErrorMessage(this.commonservice.invalidTokenMsg);
    }
    if (this.commonservice.message) {
      setTimeout(() => {
        this.success_msg = this.commonservice.message;
        this.commonservice.message = "";
      });
    }

     //Check if there is only one benefit
     this.benefitList =  this.commonservice.getBenefitList();
     if(this.is_logged_in) {
      if(this.benefitList?.length === 1) {
        this.commonservice.emitIsSingleBenefit('true');
      } else {
       this.commonservice.emitIsSingleBenefit('false');
      }
     } else {
      this.commonservice.emitIsSingleBenefit('false');
     }
     
    let etoken;
    this.route.queryParams.subscribe(url=>{
      etoken = url.etoken;
    })

    
    

    if(!etoken){
      this.commonservice.emitIsSSO('false');
    }
    else{
      this.commonservice.emitIsSSO('true');
      this.show_loading = true;
      let companyid = environment.company_id;
      let webId = environment.website_id;
      this.apiService.validateToken(etoken,companyid,webId).subscribe((response: any) => {
        if(response.data.entity_id && response.data.entity_id != '0') {
          let customerId = response.data.entity_id; 
          this.apiService.getMemInfo1(customerId).subscribe((memInfoResponse: any) => {
            let data1 = [];
            let dataobj = {
                customer_id: memInfoResponse.data.customer_id,
                club_code: memInfoResponse.data.club_code,
                branding: '',
                member_id: memInfoResponse.data.alt_member_club_id,
                offer_code: memInfoResponse.data.offer_code,
                fname: memInfoResponse.data.fname,
                lname: memInfoResponse.data.lname,
                addr1: memInfoResponse.data.addr1,
                addr2: memInfoResponse.data.addr2,
                city: memInfoResponse.data.city,
                state: memInfoResponse.data.state_province,
                zip: memInfoResponse.data.zip1,
                country: '',
                phone1: memInfoResponse.data.phone1,
                phone2: memInfoResponse.data.phone2,
                email: memInfoResponse.data.email,
              }
              data1.push(dataobj);
              let formattedResponse = {
                status: memInfoResponse.status,
                code: memInfoResponse.code,
                message: memInfoResponse.message,
                session: memInfoResponse.session,
                data: data1,
                token: response.data.jwt_token,
                sso_token: etoken,
              }

              this.commonservice.setCookieExpiry();
              this.commonservice.setMembershipDetails(formattedResponse);
              this.commonservice.setSSOToken(formattedResponse.sso_token);
              localStorage.setItem('club_code', formattedResponse.data[0].club_code);
              localStorage.setItem('selectedMember', JSON.stringify(formattedResponse.data[0]));
              localStorage.setItem("customer_id", formattedResponse.data[0].customer_id);
              localStorage.setItem("logged_in", "true");
              localStorage.setItem("ssotoken", formattedResponse.sso_token);

              // this._cookieService.put(
              //   "session_id",
              //   formattedResponse.token,
              //   this.cookie_options
              // );
              localStorage.setItem("session_id", formattedResponse.token);

              // this._cookieService.put(
              //   "user_id",
              //   formattedResponse.data[0].email,
              //   this.cookie_options
              // );
              localStorage.setItem("user_id", formattedResponse.data[0].email);

              this.is_logged_in = true;
              localStorage.setItem("logged_in", "true"); 

              this.apiService.getBenefits(formattedResponse.data[0].customer_id)
              .subscribe((data:any) =>{
              this.commonservice.setBenefitList(data.data);
              localStorage.setItem('benefit_list', JSON.stringify(data.data));
              this.commonservice.setBenefitContent({});
              this.commonservice.emitLogin(formattedResponse.data[0].offer_code);
              this.show_loading = false;
              this.commonservice.invalidTokenMsg = "";
              if(data.data?.length == 1) {
                this.commonservice.emitIsSingleBenefit('true');
                this.singleBenefitPath = this.environmentVars.benefitsRoutes?.find(ben => ben.benefit_code === data.data[0].benefit_code)?.path
                this.router.navigate([this.singleBenefitPath])
              } else {
                this.commonservice.emitIsSingleBenefit('false');
                this.router.navigate([this.ref_url]);
              }
              },
              errorResponse => {
                this.commonservice.setBenefitList([]);
                this.commonservice.emitLogin(formattedResponse.data[0].offer_code);
                this.show_loading = false;
                this.commonservice.invalidTokenMsg = "";
                this.router.navigate([this.ref_url]);
                this.show_loading = false;
                this.showErrorMessage(
                  this.commonservice.getErrorMessage(errorResponse)
                );
              });

              this.apiService.getMemInfo(formattedResponse.data[0].customer_id).subscribe(
                (response: any) => {
                  this.show_loading = false;
                  localStorage.setItem("enrollment_dt", response.data?.enrollment_dt);
                  this.commonservice.emitIsCombinedUser(environment.club_codes.indexOf(response.data?.club_code) >=0 ? true : false);
                },
                errorResponse => {
                  this.show_loading = false;
                  this.showErrorMessage(
                    this.commonservice.getErrorMessage(errorResponse)
                  );
                }
              );
            },(errorResponse) => {   
              this.show_loading = false;
              console.log(errorResponse);
              // this.handleError(this.commonservice.getErrorMessage(errorResponse)); 
            });
        }else {  
          // this.handleError("Member not found");    
          this.show_loading = false;
          console.log('error');
        }
      },(errorResponse) => {   
        // this.handleError(this.commonservice.getErrorMessage(errorResponse)); 
        this.show_loading = false;     
        console.log(errorResponse);    
       if(errorResponse?.error?.message?.includes('Token was not valid')) {
          this.router.navigate([`/error`, 'Token was not valid']);
        } 
      });
    }

  }

  updateBreadcrumbLinks(){
    this.links = [
      { name: this.translationService.translate('bread_crumbs.home'), url: '' },
      { name: this.translationService.translate('bread_crumbs.login'), url: '/login' },
    ];
    console.log(this.links);
  }


  forgotPwd() {}

  login(form) {
    let postData = {
      companyId: environment.company_id,
      websiteId: environment.website_id,
      userId: this.login_data.email,
      password: this.login_data.password
    };
    this.form_submitted = true;
    if (!form.valid) {
      return;
    }
    this.show_loading = true;
    this.apiService.login(postData).subscribe(
      (response: any) => {
                    //for testing

        this.commonservice.setCookieExpiry();
        this.commonservice.setMembershipDetails(response.data);
        this.commonservice.setSelectedMembership(response.data[0]);
        this.commonservice.setSSOToken(response.sso_token);
        localStorage.setItem('club_code', response.data[0].club_code);
        localStorage.setItem('selectedMember', JSON.stringify(response.data[0]));
        localStorage.setItem("customer_id", response.data[0].customer_id);
        localStorage.setItem("logged_in", "true");
        localStorage.setItem("ssotoken", response.sso_token);
        // this._cookieService.put(
        //   "session_id",
        //   response.token,
        //   this.cookie_options
        // );
        localStorage.setItem("session_id", response.token);
        // this._cookieService.put(
        //   "user_id",
        //   response.data[0].email,
        //   this.cookie_options
        // );
        localStorage.setItem("user_id", response.data[0].email);
        this.is_logged_in = true;
        localStorage.setItem("logged_in", "true");      

        this.apiService.getBenefits(response.data[0].customer_id)
        .subscribe((data:any) =>{
                      //for testing

          let TELEMED_VAL_AD = data.data.some(obj => obj.benefit_code === 'TLTMED8');
          localStorage.setItem("TELEMED_VAL_AD",TELEMED_VAL_AD);
          this.commonservice.setBenefitList(data.data);
          localStorage.setItem('benefit_list', JSON.stringify(data.data));
          this.commonservice.setBenefitContent({});
          this.commonservice.emitLogin(response.data[0].offer_code);
          this.show_loading = false;
          this.commonservice.invalidTokenMsg = "";

          if(data.data?.length === 1) {
             this.commonservice.emitIsSingleBenefit('true');
             this.singleBenefitPath = this.environmentVars.benefitsRoutes?.find(ben => ben.benefit_code === data.data[0].benefit_code)?.path
            } else {
            this.commonservice.emitIsSingleBenefit('false');
           }

           if(data.data?.length == 1) 
            this.router.navigate([this.singleBenefitPath])
          else 
            this.router.navigate([this.ref_url]);
        },

        errorResponse => {
          this.commonservice.setBenefitList([]);
          this.commonservice.emitLogin(response.data[0].offer_code);
          this.show_loading = false;
          this.commonservice.invalidTokenMsg = "";
          this.router.navigate([this.ref_url]);
          this.showErrorMessage(
            this.commonservice.getErrorMessage(errorResponse)
          );
        });

        this.apiService.getMemInfo(response.data[0].customer_id).subscribe(
          (response: any) => {
            this.show_loading = false;
            localStorage.setItem("enrollment_dt", response.data?.enrollment_dt);
            //for testing
            this.commonservice.emitIsCombinedUser(environment.club_codes.indexOf(response.data?.club_code) >=0 ? true : false);
          },
          errorResponse => {
            this.show_loading = false;
            this.showErrorMessage(
              this.commonservice.getErrorMessage(errorResponse)
            );
          }
        );
      },
      errorResponse => {
        this.show_loading = false;
        this.showErrorMessage(
          this.commonservice.getErrorMessage(errorResponse)
        );
      }
    );
  }

  showErrorMessage(message) {
    if(this.lang  == 'es' && message.toLowerCase().includes('the username and password combination entered does not match our records')) {
      message = 'La combinación de nombre de usuario y contraseña introducida no coincide con nuestros registros';
    }
    this.error_msg = message;
    this.show_error_msg = true;
    window.scrollTo(0, 0);
  }

  @HostListener("document:click", ["$event"])
  clickout(event) {
    this.show_error_msg = false;
    this.error_msg = "";
    this.success_msg = "";
    this.commonservice.invalidTokenMsg = "";
  }

}
