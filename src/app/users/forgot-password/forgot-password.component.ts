import { Component, OnInit, HostListener } from "@angular/core";
import { Router } from "@angular/router";
import { CommonService } from "../../service/common.service";
import { environment } from "../../../environments/environment";
import { HttpApiService } from "../../service/http-api.service";
import { TranslationService } from "src/app/service/translation.service";


@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {

  user_data: any = {};
  show_email_error: boolean = false;
  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  success_msg: string;
  form_submitted: boolean;
  memberships: any = [];
  show_memeberships: boolean;
  links: any[] = [];
  url;
  lang;
  

  constructor(
    private apiService: HttpApiService,
    private router: Router,
    private commonservice: CommonService,
    private translationService: TranslationService
  ) {}

  ngOnInit() {
    this.commonservice.invalidTokenMsg = "";
    window.scrollTo(0, 0);
    // this.url = localStorage.getItem('lang');
    this.lang = localStorage.getItem('lang');
    this.translationService.language$.subscribe(lang => {
      this.updateBreadcrumbLinks();
      this.lang = localStorage.getItem('lang');

    });
    this.updateBreadcrumbLinks(); 
  }

  reset(form) {
    this.form_submitted = true;
    if (!form.valid) {
      return;
    } else {
      this.getMembershipsforEmail();
    }
  }

  getMembershipsforEmail() {
    this.show_loading = true;
    this.apiService.getMembershipsforEmail(this.user_data.email).subscribe(
      (response: any) => {
        this.triggerEmail(response.data[0].customer_id);
      },
      errorResponse => {
        this.show_loading = false;
        console.log(errorResponse.error.message);
        if(this.lang == "es") errorResponse.error.message = errorResponse.error.message.replace("Member Not Found!","¡Miembro no encontrado!");
        console.log(errorResponse.error.message);
        this.showErrorMessage(
          this.commonservice.getErrorMessage(errorResponse)
        );
      }
    );
  }

  triggerEmail(customerId) {
    let postData = {
      companyId: environment.company_id,
      websiteId: environment.website_id,
      customerId: customerId
    };
    this.apiService.sendEmail(postData).subscribe(
      (response: any) => {
        this.show_loading = false;
        if(this.lang == 'es') {
          this.commonservice.setPromptMessage(
            "Por favor revise su correo electrónico para Restablecer Contraseña."
          );         
        }
        else {
          this.commonservice.setPromptMessage(
            "Please check your email to Reset Password."
          );
        }
        this.router.navigate(["/login"]);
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
    if(this.lang == 'es' && message.toLowerCase().includes('no membership was found for')) {
      var mail = message.split(' ');
      mail = mail[mail.length - 1];
      message = 'No se encontró membresía para '+mail;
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
  }
  updateBreadcrumbLinks(){
    this.links = [
      { name: this.translationService.translate('bread_crumbs.home'), url: '' },
      { name: this.translationService.translate('bread_crumbs.forget_pswd'), url: '/forgot_password' },
    ];
    
  }

}
