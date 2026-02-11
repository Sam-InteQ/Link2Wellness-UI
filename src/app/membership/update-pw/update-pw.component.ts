import { Component, OnInit, HostListener, Output, EventEmitter } from "@angular/core";
import { CommonService } from "../../service/common.service";
import { environment } from "../../../environments/environment";
import { HttpApiService } from "../../service/http-api.service";
import { TranslationService } from "src/app/service/translation.service";

@Component({
  selector: "app-update-pw",
  templateUrl: "./update-pw.component.html",
  styleUrls: ["./update-pw.component.scss"]
})
export class UpdatePwComponent implements OnInit {

  @Output() onSuccess = new EventEmitter<any>();

  pw_data: any = {
    new_pw: "",
    curr_pw: ""
  };
  show_email_error: boolean = false;
  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  success_msg: string;
  sel_membership;
  form_submitted = false;
  space_error: any = {};
  show_pw_error: boolean;
  url;
  lang;

  constructor(
    private apiService: HttpApiService,
    private commonservice: CommonService,
    private translationService: TranslationService

  ) {}

  ngOnInit() {
    this.url = localStorage.getItem('isSpanish');
    this.sel_membership = JSON.parse(localStorage.getItem('selectedMember'));

    this.lang = localStorage.getItem('lang');
    this.translationService.language$.subscribe(lang => {
      this.lang = localStorage.getItem('lang');
    });
  }

  changePw(form) {
    this.form_submitted = true;
    if (!form.valid || !this.pw_data.new_pw.trim() || !this.pw_data.curr_pw.trim()) {
      return;
    } else {
      this.show_loading = true;
      let putData = {
        companyId: environment.company_id,
        websiteId: environment.website_id,
        userId: this.sel_membership ? this.sel_membership.email : '',
        new: this.pw_data.new_pw,
        current: this.pw_data.curr_pw
      };
      this.apiService
        .updateProfilePwd(putData, this.sel_membership.customer_id)
        .subscribe(
          (response: any) => {
            this.show_loading = false;
            if(this.lang == 'es') {
              this.success_msg = "Contraseña actualizada con éxito.";
            }
            else {
              this.success_msg = "Password successfully updated.";
            }
            this.onSuccess.emit({data: this.success_msg}); 
          },
          errorResponse => {
            this.show_loading = false;
            if(this.lang == "es") errorResponse.error.message = errorResponse.error.message.replace("Incorrect current password","Contraseña actual incorrecta");
            this.showErrorMessage(
              this.commonservice.getErrorMessage(errorResponse)
            );                       
          }
        );
    }
  }

  setSpaceError(value, field) {
    if (value) {
      value = value.trim();
    }
    this.space_error[field] = value === "" ? true : false;
  }

  showErrorMessage(message) {  
    if(this.lang == 'es' && message.toLowerCase().includes('incorrect current password')) {
      message = 'Contraseña actual incorrecta';
    } 
    setTimeout(()=> {
      this.error_msg = message;
      this.show_error_msg = true;
    });
  }

  @HostListener("document:click", ["$event"])
  clickout(event) {
    this.show_error_msg = false;
    this.error_msg = "";
    this.success_msg = "";
  }
}
