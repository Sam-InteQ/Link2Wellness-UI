import { Component, OnInit, HostListener, Input, Output, EventEmitter } from "@angular/core";
import { CommonService } from "../../service/common.service";
import { environment } from "../../../environments/environment";
import { HttpApiService } from "../../service/http-api.service";
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { customRequiredValidator } from '../../validators/custom-required.validator';

@Component({
  selector: "app-personal-info",
  templateUrl: "./personal-info.component.html",
  styleUrls: ["./personal-info.component.scss"]
})
export class PersonalInfoComponent implements OnInit {

  @Output() onSuccess = new EventEmitter<any>();
  @Output() onCancel = new EventEmitter<any>();
  @Input() user_data: any;

  show_email_error: boolean = false;
  show_phone1_error: boolean = false;
  show_phone2_error: boolean = false;
  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  success_msg: string;
  is_edit: boolean = true;
  form_submitted: boolean = false;
  customer_id;
  show_fname_error: boolean;
  show_lname_error: boolean;
  show_city_error: boolean;
  show_zip_error: boolean;
  show_state_error: boolean;
  show_addr1_error: boolean;
  personalInfo: UntypedFormGroup;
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

  constructor(
    private apiService: HttpApiService,
    private commonservice: CommonService,
    private formBuilder: UntypedFormBuilder,
  ) {
    this.personalInfo = this.formBuilder.group({
      fname: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z ]*$/), customRequiredValidator()]],
      lname: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z ]*$/), customRequiredValidator()]],
      addr1: ['', [Validators.required, Validators.maxLength(40), customRequiredValidator()]],
      addr2: ['', [Validators.maxLength(40)]],
      phone1: ['', [Validators.required, Validators.maxLength(12), Validators.pattern(/^[2-9]\d{9}$/), customRequiredValidator()]],
      phone2: ['', [Validators.maxLength(12), Validators.pattern(/^[2-9]\d{9}$/)]],
      city: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z-. ]*$/), customRequiredValidator()]],
      state_province: ['', [Validators.required]],
      zip1: ['', [Validators.required, Validators.pattern(/^\d{5}(?:[-]?\d{4})?$/), customRequiredValidator()]],
      email: ['', [Validators.required, Validators.maxLength(80), Validators.pattern(/^[_a-zA-Z0-9!#\$%&/'\*\+/=\?\^_`\{\|}~-]+(\.[_a-zA-Z0-9!#\$%&'\*\+/=\?\^_`\{\|}~-]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*(\.[a-zA-Z]{2,4})$/)]],
    });
  }

  ngOnInit() {
    this.user_data = Object.assign({}, this.user_data);
    this.setInitialForm();
  }



// convenience getter for easy access to form fields
get f(): any {
  return this.personalInfo.controls;
}

  saveInfo(form) {
    this.form_submitted = true;
    if (!form.valid) {
      return;
    }
    let date = new Date(this.user_data.birthdate);
    let birthDate =
      (date.getMonth() > 8
        ? date.getMonth() + 1
        : "0" + (date.getMonth() + 1)) +
      "/" +
      (date.getDate() > 9 ? date.getDate() : "0" + date.getDate()) +
      "/" +
      date.getFullYear();
    this.show_loading = true;
    let postData: any = {};
    postData.updName = "T";
    postData.updAddress = "T";
    postData.updPhone = "T";
    postData.updEmail = "T";
    postData.updBirthdate = "T";
    postData.updMaidenNm = "T";
    postData.updSsNo = "T";
    postData.singleLogin = "F";
    postData.companyId = environment.company_id;
    postData.websiteId = environment.website_id;
    postData.state = this.f.state_province.value.trim();
    postData.prefix = this.user_data.prefix ? this.user_data.prefix : "";
    postData.fname = this.f.fname.value.trim();
    postData.init = this.user_data.init ? this.user_data.init : "";
    postData.lname = this.f.lname.value.trim();
    postData.suffix = this.user_data.suffix ? this.user_data.suffix : "";
    postData.addr1 = this.f.addr1.value.trim();
    postData.addr2 = this.f.addr2.value.trim();
    postData.addr3 = this.user_data.addr3 ? this.user_data.addr3 : "";
    postData.city = this.f.city.value.trim();
    postData.zip1 = this.f.zip1.value.trim();
    postData.zip2 = this.user_data.zip2 ? this.user_data.zip2 : "";
    postData.country = this.user_data.country ? this.user_data.country : "";
    postData.phone1 = this.f.phone1.value;
    postData.phone2 = this.f.phone2.value;
    postData.email = this.f.email.value;
    postData.birthdate = this.user_data.birthdate ? birthDate : "";
    postData.maidenNm = this.user_data.maidenNm ? this.user_data.maidenNm : "";
    postData.ssNo = this.user_data.ssNo ? this.user_data.ssNo : "";

    this.apiService.updateMemProfile(postData, this.user_data.customer_id).subscribe(
      (response: any) => {
        this.form_submitted = false;
        this.onSuccess.emit();
      },
      errorResponse => {
        this.show_loading = false;
        this.showErrorMessage(
          this.commonservice.getErrorMessage(errorResponse)
        );
      }
    );
  }

  setInitialForm(): void {
    if (!this.user_data) {
      this.user_data = {};
    } else {
      this.personalInfo.patchValue(this.user_data);
    }  
  }

  cancelEdit() {
    this.user_data = JSON.parse(localStorage.getItem("selectedMember"));
    this.customer_id = localStorage.getItem("customer_id");
    this.onCancel.emit();
  }

  showErrorMessage(message) {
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
