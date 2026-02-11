import { Component, OnInit, ViewChild } from '@angular/core';
import { Router, ActivatedRoute} from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { customRequiredValidator } from '../../../../../validators/custom-required.validator';
import { PopupModalComponent } from 'src/app/modules/shared/components/popup-modals/popup-modal/popup-modal.component';
import { SharedModuleService } from '../../../../shared/services/sharedmodule.service';
import { environment } from 'src/environments/environment';
import { HttpApiService } from 'src/app/service/http-api.service';

@Component({
  selector: 'app-two-page-step-one',
  templateUrl: './two-page-step-one.component.html',
  styleUrls: ['./two-page-step-one.component.scss']
})
export class TwoPageStepOneComponent implements OnInit {

  startHereForm: UntypedFormGroup;
  user_data: any = {};
  form_submitted: boolean;
  space_error: any = {};
  show_email_error: boolean = false;
  offer_code;
  current_url;
  isShow: boolean;
  premiumBenefitInfo: any = null;
  showLoader: boolean;
  fetchingBenefits: boolean = false;
  @ViewChild('offerBenefits', { static: false }) offerBenefits: PopupModalComponent;
  
  constructor(private router: Router, private route: ActivatedRoute, private formBuilder: UntypedFormBuilder,
    private sharedModService: SharedModuleService, private apiService: HttpApiService) {
    this.formValidation();
  }

  ngOnInit(): void {
    this.show_email_error = false;
    this.route.queryParams.subscribe(url => {
      this.offer_code = url.offer_code;
    });
    if(this.offer_code){
      localStorage.setItem('enroll_offer_code',this.offer_code);
      this.getAgreement();
    }
  }

  formValidation(): void {
    /** Form Validation */
    this.startHereForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z ]*$/), customRequiredValidator()]],
      lastName: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z ]*$/), customRequiredValidator()]],
      email: ['', [Validators.required, Validators.maxLength(80), Validators.pattern(/^[_a-zA-Z0-9!#\$%&/'\*\+/=\?\^_`\{\|}~-]+(\.[_a-zA-Z0-9!#\$%&'\*\+/=\?\^_`\{\|}~-]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*(\.[a-zA-Z]{2,4})$/)]],
    });
  }

  // convenience getter for easy access to form fields
  get f(): any {
    return this.startHereForm.controls;
  }

  continueForm(form): void {
    this.form_submitted = true;
    const enrollData = {
      firstName: this.f.firstName.value.trim(),
      lastName: this.f.lastName.value.trim(),
      email: this.f.email.value.trim()
    };
    if (!form.valid) {
      return;
    } else {
      localStorage.setItem('enroll_data', JSON.stringify(enrollData));
      if(this.route.parent.parent.snapshot.params['company']) {
        this.router.navigate([`${this.route.parent.parent.snapshot.params['company']}/enroll/twopage/step2`],
        {queryParams: { offer_code: localStorage.getItem('enroll_offer_code')}});
      }
      else {
        this.router.navigate([`/enroll/404`]);
      }
    }
  }

  setSpaceError(value, field): void {
    if (value) {
      value = value.trim();
    }
    this.space_error[field] = (value === '') ? true : false;
  }

  renderPremiumBenefits(agreement) {
    this.premiumBenefitInfo = environment.premiumBenefits.filter((benefit: any) => 
    benefit.premium_code === agreement.premium_code);
    if(this.premiumBenefitInfo.length > 0) {
      this.premiumBenefitInfo[0]['premium_desc'] = agreement.premium_desc;
      this.premiumBenefitInfo =  this.premiumBenefitInfo[0];
    }
  }

  getAgreement(): void {
    this.showLoader = true;
    if(this.sharedModService.getAgreement(this.offer_code)) {
        this.renderPremiumBenefits(this.sharedModService.getAgreement(this.offer_code));
        this.showLoader = false;
        return;
    }
    this.fetchingBenefits = true;
    this.apiService.agreement(this.offer_code).subscribe((response: any) => {
      if(response && response.data) {
        this.sharedModService.setAgreement(this.offer_code, response.data);
        this.renderPremiumBenefits(response.data);
      }
      this.showLoader = false;
      this.fetchingBenefits = false;
    }, (errorResponse) => {
      this.showLoader = false;
      this.fetchingBenefits = false;
    });
  }


}
