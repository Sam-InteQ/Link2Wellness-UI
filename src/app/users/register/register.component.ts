import { Component, OnInit, HostListener } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { customRequiredValidator } from '../../validators/custom-required.validator';
import { CommonService } from '../../service/common.service';
import { environment } from '../../../environments/environment';
import { HttpApiService } from '../../service/http-api.service';
import { TranslationService } from 'src/app/service/translation.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent implements OnInit {

  user_data: any = {}
  show_email_error: boolean = false;
  show_conf_email_error: boolean = false;
  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  success_msg: string;
  space_error: any = {};
  show_pw_error: boolean;
  links: any[] = [];
  joinForm: UntypedFormGroup;
  joinSubmitted: boolean;
  // url;
  lang;

  constructor(private formBuilder: UntypedFormBuilder,private router: Router, private commonservice: CommonService, private apiService: HttpApiService,private translationService: TranslationService) {
    window.scrollTo(0, 0);
    this.joinForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z ][a-zA-Z\s]*$/), customRequiredValidator()]],
      lastName: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z ][a-zA-Z\s]*$/), customRequiredValidator()]],
      password: ['', [Validators.required, customRequiredValidator()]],
      confirmPassword: ['', [Validators.required, customRequiredValidator()]],
      email: ['', [Validators.required, Validators.maxLength(80), Validators.pattern(/^[_a-zA-Z0-9!#\$%&/'\*\+/=\?\^_`\{\|}~-]+(\.[_a-zA-Z0-9!#\$%&'\*\+/=\?\^_`\{\|}~-]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*(\.[a-zA-Z]{2,4})$/)]],
      confirmEmail: ['', [Validators.required, Validators.maxLength(80), Validators.pattern(/^[_a-zA-Z0-9!#\$%&/'\*\+/=\?\^_`\{\|}~-]+(\.[_a-zA-Z0-9!#\$%&'\*\+/=\?\^_`\{\|}~-]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*(\.[a-zA-Z]{2,4})$/), customRequiredValidator()]],
      agentCode: ['', [Validators.required,customRequiredValidator(), Validators.pattern(/^[a-zA-Z0-9 ]*$/)]],
      confirmagentCode: ['', [Validators.required,customRequiredValidator(), Validators.pattern(/^[a-zA-Z0-9 ]*$/)]]
    }, { validator: this.checkIfMatchingEmail('email', 'confirmEmail') });
  }

  ngOnInit() {
    this.show_email_error = false;
    this.show_conf_email_error = false;
    this.show_pw_error = false;
    this.lang = localStorage.getItem('lang');
    this.translationService.language$.subscribe(lang => {
      this.updateBreadcrumbLinks();
      this.lang = localStorage.getItem('lang');
    });
    this.updateBreadcrumbLinks(); 

    window.scrollTo(0, 0);
  }

  /*******************************Custom Method to Validate New and Confirm Email Fields***************************************** */
  private checkIfMatchingEmail(email: string, confirmEmail: string) {
    return (joinForm: UntypedFormGroup) => {
      const emailInput = joinForm.controls[email],
        confirmEmailInput = joinForm.controls[confirmEmail];
      if (emailInput.value && confirmEmailInput.value && emailInput.value.toLowerCase() !== confirmEmailInput.value.toLowerCase()) {
        return confirmEmailInput.setErrors({ notEquivalent: true });
      } else {
        return;
      }
    };
  }

  get j() { return this.joinForm.controls; }

  updateBreadcrumbLinks(){
    this.links = [
      { name: this.translationService.translate('bread_crumbs.home'), url: '' },
      { name: this.translationService.translate('bread_crumbs.register'), url: '/register' },
    ];
    console.log(this.links);
    
  }


  joinFormSubmit(){
    this.joinSubmitted = true;
    // stop here if form is invalid
    if (this.joinForm.invalid || (this.j.password.value !== this.j.confirmPassword.value)) {
      return;
    } else {
      let postData = this.getJoinPostData();
      this.show_loading = true;
      this.apiService.register(postData).subscribe((response: any) => {
        this.show_loading = false; 
        if(this.lang == 'es'){
          this.commonservice.setSuccessMessage("Cuenta creada con éxito. Por favor inicie sesión para continuar.");
        }
        else {
          this.commonservice.setSuccessMessage("Account successfully created. Please login to continue.");
        }
        this.router.navigate(['login']);
      }, (errorResponse) => {
        this.show_loading = false;
        if(this.lang == "es") errorResponse.error.message = errorResponse.error.message.replace("Account Already Exists or Member ID cannot be located. Please log in or try again","La cuenta ya existe o no se puede localizar la identificación del miembro. Por favor inicia sesión o inténtalo nuevamente.");
        this.showErrorMessage(this.commonservice.getErrorMessage(errorResponse));      
      });
    }
  }

  getJoinPostData() {
    let postData = {
      companyId: environment.company_id,
      websiteId: environment.website_id,
      fname: this.j.firstName.value ? this.j.firstName.value.trim() : this.j.firstName.value,
      lname: this.j.lastName.value ? this.j.lastName.value.trim() : this.j.lastName.value,
      email: this.j.email.value,
      password: this.j.password.value,
      userId: this.j.agentCode.value,
    }
    return postData;
  }

  showErrorMessage(message) {
    this.error_msg = message;
    this.show_error_msg = true;   
    window.scrollTo(0, 0);
  }

  setSpaceError(value, field) {
    if(value) {
      value = value.trim();      
    }
    this.space_error[field] = (value === "") ? true : false;    
  }

  @HostListener("document:click", ["$event"])
  clickout(event) {
    this.show_error_msg = false;
    this.error_msg = "";
    this.success_msg = "";
  }
}
