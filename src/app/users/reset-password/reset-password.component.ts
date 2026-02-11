import { Component, OnInit, HostListener } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { CommonService } from "../../service/common.service";
import { environment } from "../../../environments/environment";
import { HttpApiService } from "../../service/http-api.service";
import { TranslationService } from 'src/app/service/translation.service';

@Component({
  selector: 'app-reset-password',
  templateUrl: './reset-password.component.html',
  styleUrls: ['./reset-password.component.scss']
})
export class ResetPasswordComponent implements OnInit {

  user_data: any = {}
  show_email_error: boolean = false;
  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  success_msg: string;
  form_submitted: boolean;
  is_logged_in : boolean = false;
  inviteId;
  is_invitation_valid : boolean;
  customerId : string;
  email: string;
  show_confPwdFld_error: boolean;
  show_newPwdFld_error: boolean;
  url;
  lang;

  constructor(private route: ActivatedRoute,
    private router: Router, private apiService: HttpApiService,
    private commonservice: CommonService,private translationService: TranslationService) { }

  ngOnInit() {
    // this.url = localStorage.getItem('isSpanish');
    this.translationService.language$.subscribe(lang => {
      this.lang = localStorage.getItem('lang');
    });
    this.lang = localStorage.getItem('lang');
    
    this.inviteId = this.route.snapshot.queryParamMap.get('etoken');
    if(this.inviteId){
      this.checkIfInvitationValid();
    }else{
      this.commonservice.setInvalidTokenErrorMsg('No token found');
      this.router.navigate(['/login']);
    }
  }

  checkIfInvitationValid(){
    this.show_loading = true;
    this.apiService.validatePwResetToken(this.inviteId).subscribe((response: any) => {
      this.show_loading = false;
      this.is_invitation_valid = true;
      this.customerId = response.data.customer_id;
      this.email = response.data.email;
    }, (errorResponse) => {
      this.show_loading = false;
      this.is_invitation_valid = false;
      this.commonservice.setInvalidTokenErrorMsg(errorResponse.error.message);
      this.router.navigate(['/login']);
      this.showErrorMessage(this.commonservice.getErrorMessage(errorResponse));
    });
  }

  showErrorMessage(message) {
    this.error_msg = message;
    this.show_error_msg = true;
    window.scrollTo(0, 0);
  }

  setPassword(form) {
    this.form_submitted = true;
    if(!form.valid) {
      return;
    } else{
      if(this.is_invitation_valid) {
        this.is_logged_in = true;
        this.show_loading = true;
        let putData = {
          companyId: environment.company_id,
          websiteId: environment.website_id,
          userId: this.email,
          password: this.user_data.password
        }
        this.apiService.resetPassword(putData, this.customerId).subscribe((response: any) => {
          this.show_loading = false;
          if(this.lang == 'es') {
            this.commonservice.setPromptMessage("Restablecimiento de contraseña con éxito. Por favor inicie sesión para continuar.");
          }
          else {
            this.commonservice.setPromptMessage("Password Reset Successfully. Please login to continue.");
          }
          this.router.navigate(['/login']);
        }, (errorResponse) => {
          this.show_loading = false;
          this.showErrorMessage(this.commonservice.getErrorMessage(errorResponse));
        });
      }
    }
  }

  @HostListener("document:click", ["$event"])
  clickout(event) {
    this.show_error_msg = false;
    this.error_msg = "";
    this.success_msg = "";
  }

}
