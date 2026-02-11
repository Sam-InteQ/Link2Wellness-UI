import { Component, OnInit, ViewChild, HostListener } from '@angular/core';
import { PopupModalComponent } from '../popup-modals/popup-modal/popup-modal.component';
import { HttpApiService } from '../../../../service/http-api.service';
import { environment } from '../../../../../environments/environment';
import { Router, ActivatedRoute } from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { customRequiredValidator } from '../../../../validators/custom-required.validator';
import { CreditCard } from 'angular-cc-library';
import { CommonService } from '../../../../service/common.service';
import { SharedModuleService } from '../../services/sharedmodule.service';
declare let gtag: Function;

@Component({
  selector: 'app-enroll-form',
  templateUrl: './enrollform.component.html',
  styleUrls: ['./enrollform.component.scss']
})
export class EnrollformComponent implements OnInit {

  @ViewChild('thanksModal', { static: false }) thanksModal: PopupModalComponent;

  envVars = environment;
  enrollForm: UntypedFormGroup;
  user_data: any = {};
  form_submitted: boolean;
  space_error: any = {};
  show_email_error = false;
  isValidForm = true;
  agreeTermsFlag = false;
  viewBenefitsDetails = false;
  showLoader: boolean;
  isShow = false;
  isShowPrivacy = false;
  isShowThanks = false;
  credit_card: any;
  error_msg: string;
  show_error_msg: boolean;
  offer_code;
  agreeData = {
    product_name: '',
    billing: '',
    monthly_fee: '',
    web_domain: '',
    company_offer_code: '',
    trial_fee: ''
  };
  ccTypes = [
    {
      key: 'VISA',
      label: 'Visa'
    },
    {
      key: 'MASTERCARD',
      label: 'Mastercard'
    },
    {
      key: 'DISCOVER',
      label: 'Discover'
    }
  ];
  months = [
    '01', '02', '03', '04', '05', '06', '07', '08', '09', '10', '11', '12'
  ];
  noOfYears = 20;
  years = [];
  states = [
    { code: 'AK', name: 'Alaska' },
    { code: 'AL', name: 'Alabama' },
    { code: 'AR', name: 'Arkansas' },
    { code: 'AZ', name: 'Arizona' },
    { code: 'CA', name: 'California' },
    { code: 'CO', name: 'Colorado' },
    { code: 'CT', name: 'Connecticut' },
    { code: 'DE', name: 'Delaware' },
    { code: 'FL', name: 'Florida' },
    { code: 'GA', name: 'Georgia' },
    { code: 'HI', name: 'Hawaii' },
    { code: 'ID', name: 'Idaho' },
    { code: 'IL', name: 'Illinois' },
    { code: 'IN', name: 'Indiana' },
    { code: 'KS', name: 'Kansas' },
    { code: 'LA', name: 'Louisiana' },
    { code: 'MA', name: 'Massachusetts' },
    { code: 'MD', name: 'Maryland' },
    { code: 'ME', name: 'Maine' },
    { code: 'MI', name: 'Michigan' },
    { code: 'MN', name: 'Minnesota' },
    { code: 'MO', name: 'Missouri' },
    { code: 'MS', name: 'Mississippi' },
    { code: 'MT', name: 'Montana' },
    { code: 'NC', name: 'North Carolina' },
    { code: 'ND', name: 'North Dakota' },
    { code: 'NE', name: 'Nebraska' },
    { code: 'NH', name: 'New Hampshire' },
    { code: 'NJ', name: 'New Jersey' },
    { code: 'NM', name: 'New Mexico' },
    { code: 'NV', name: 'Nevada' },
    { code: 'NY', name: 'New York' },
    { code: 'OH', name: 'Ohio' },
    { code: 'OK', name: 'Oklahoma' },
    { code: 'OR', name: 'Oregon' },
    { code: 'PA', name: 'Pennsylvania' },
    { code: 'RI', name: 'Rhode Island' },
    { code: 'SC', name: 'South Carolina' },
    { code: 'SD', name: 'South Dakota' },
    { code: 'TN', name: 'Tennessee' },
    { code: 'TX', name: 'Texas' },
    { code: 'VA', name: 'Virginia' },
    { code: 'WA', name: 'Washington' },
    { code: 'WI', name: 'Wisconsin' },
    { code: 'WV', name: 'West Virginia' },
    { code: 'WY', name: 'Wyoming' }
  ];
  privacyLink = '';
  termsLink = '';
  companyName = '';
  isDisable = false;

  constructor(private router: Router, private apiService: HttpApiService, private route: ActivatedRoute,
    private formBuilder: UntypedFormBuilder, private commonservice: CommonService, private sharedModService: SharedModuleService) {
    this.formValidation();
    this.credit_card = CreditCard;
  }

  ngOnInit(): void {
    this.route.queryParams.subscribe(url => {
      this.offer_code = url.offer_code;
      if(this.offer_code){
        localStorage.setItem('enroll_offer_code',this.offer_code);
      }
      this.setInitialForm();
    });
  }

  formValidation(): void {
      /** Form Validation */
    this.enrollForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z ]*$/), customRequiredValidator()]],
      lastName: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z ]*$/), customRequiredValidator()]],
      address: ['', [Validators.required, Validators.maxLength(40), customRequiredValidator()]],
      city: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z-. ]*$/), customRequiredValidator()]],
      state: ['', [Validators.required]],
      zipCode: ['', [Validators.required, Validators.pattern(/^\d{5}(?:[-]\d{4})?$/), customRequiredValidator()]],
      email: ['', [Validators.required, Validators.maxLength(80), Validators.pattern(/^[_a-zA-Z0-9!#\$%&/'\*\+/=\?\^_`\{\|}~-]+(\.[_a-zA-Z0-9!#\$%&'\*\+/=\?\^_`\{\|}~-]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*(\.[a-zA-Z]{2,4})$/)]],
      cc_name: ['', [Validators.required, Validators.maxLength(60), Validators.pattern(/^[a-zA-Z ]*$/), customRequiredValidator()]],
      typeOfCard: ['', [Validators.required]],
      cardNumber: ['', [Validators.required]],
      month: ['', [Validators.required]],
      year: ['', [Validators.required]],
    });
  }

  // convenience getter for easy access to form fields
  get f(): any {
    return this.enrollForm.controls;
  }

  setInitialForm(): void {
    this.user_data = JSON.parse(localStorage.getItem('enroll_data'));
    if (!this.user_data) {
      this.user_data = {};
    } else {
      this.enrollForm.patchValue(this.user_data);
    }
    this.offer_code = localStorage.getItem('enroll_offer_code');

    if (!this.offer_code) {
      this.error_msg = 'Token not found !';
      this.show_error_msg = true;
      this.isDisable = true;
    } else {
      this.getAgreement();
    }
    this.setYears();    
  }

  getAgreement(): void {
      this.showLoader = true;
      if(this.sharedModService.getAgreement(this.offer_code)) {
          this.agreeData = this.sharedModService.getAgreement(this.offer_code);
          this.showLoader = false;
          return;
      }
      this.apiService.agreement(this.offer_code).subscribe((response: any) => {
        this.agreeData = response.data;
        if(response && response.data) {
          this.sharedModService.setAgreement(this.offer_code, response.data);
        }
        else {
          this.sharedModService.broadCastAgreement$.error('');
        }
        this.showLoader = false;
      }, (errorResponse) => {
        this.showLoader = false;
        this.showErrorMessage(
          this.commonservice.getErrorMessage(errorResponse)
        );
        this.isDisable = true;
        this.sharedModService.broadCastAgreement$.error('');
      });
  }

  setYears(): void {
    const currentYear = new Date().getFullYear();

    for (let i = 0; i < this.noOfYears; i++) {
      this.years.push(currentYear + i);
    }
  }

  enroll(form): void {
    this.form_submitted = true;
    this.isValidForm = this.agreeTermsFlag;
    this.isValidForm = this.viewBenefitsDetails;
    const payload = this.setPayload();    
    if (form.valid && this.agreeTermsFlag && this.viewBenefitsDetails && (this.f.typeOfCard.value && this.f.cardNumber.value !== '' && this.credit_card.cardFromNumber(this.f.cardNumber.value) && this.f.typeOfCard.value.toLowerCase() == this.credit_card.cardFromNumber(this.f.cardNumber.value).type.toLowerCase())) {
      localStorage.removeItem('enroll_data');
      this.showLoader = true;
      this.apiService.enrollment(payload).subscribe(() => {
        this.showLoader = false;
        this.thanksModal.show();
        this.thanksModal.page.title = 'thanks';
        gtag('event', "EnrollSubmit", {
          'event_category': 'success',
          'event_label': 'Successfully enrolled'
        });
      }, (errorResponse) => {
        this.showLoader = false;
        this.showErrorMessage(
          this.commonservice.getErrorMessage(errorResponse)
        );
        gtag('event', "EnrollSubmit", {
          'event_category': 'error',
          'event_label': this.commonservice.getErrorMessage(errorResponse)
        });
      });
    } else {      
      return;
    }
  }

  setPayload(): any {
    const cardNoVal = this.f.cardNumber.value.replace(/\s+/g, '');
    return {
      companyId: this.envVars.company_id,
      websiteId: this.envVars.website_id,
      offerCode: this.agreeData.company_offer_code,
      userId: '',
      fname: this.f.firstName.value.trim(),
      lname: this.f.lastName.value.trim(),
      email: this.f.email.value,
      password: '',
      addr1: this.f.address.value.trim(),
      addr2: '',
      city: this.f.city.value.trim(),
      state: this.f.state.value,
      zip1: this.f.zipCode.value.trim(),
      zip2: '',
      phone1: '',
      phone2: '',
      birthdate: '',
      maidenName: '',
      authCode: null,
      creditGrantor: this.f.typeOfCard.value, //"NO PAY"
      memberClubId: cardNoVal, //"NO PAY"
      cardExpire: `${this.f.month.value}${this.f.year.value}`,
      saleDt: '',
      saleTm: '',
      bankNbr: null,
      source: null,
      siteId: null,
      batchCode: null,
      altBatch: null,
      cliDef1: null,
      cliDef2: null,
      cliDef3: null,
      cliDef4: null,
      cliDef5: null,
      cliDef6: null,
      nameOnCard: this.f.cc_name.value.trim(),
      altMemberClubId: null
    };
  }

  setSpaceError(value, field): void {
    if (value) {
      value = value.trim();
    }
    this.space_error[field] = (value === '') ? true : false;
  }

  showErrorMessage(message) {
    this.error_msg = message;
    this.show_error_msg = true;
    window.scrollTo(0, 0);
  }
  
  resetForm() {
    this.enrollForm.reset();
    this.enrollForm.patchValue({
      'state': '',
      'typeOfCard': '',
      'month': '',
      'year': ''
    });
    this.show_error_msg = false;
    this.error_msg = "";
    this.agreeTermsFlag = false;
    this.viewBenefitsDetails = false;
    this.form_submitted = false;
    window.scrollTo(0, 0);
  }

  navigate() {
    let url = location.pathname.split("/");
    url.shift();
    url[3] = 'step1';
    this.resetForm();
    this.router.navigate(url, {queryParams: { offer_code: localStorage.getItem('enroll_offer_code')}}); 
  }
}
