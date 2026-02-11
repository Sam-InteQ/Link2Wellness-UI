import { Component, OnInit } from '@angular/core';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { HttpApiService } from '../../service/http-api.service';
import { CommonService } from '../../service/common.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-rebate-form',
  templateUrl: './rebate-form.component.html',
  styleUrls: ['./rebate-form.component.scss']
})
export class RebateFormComponent implements OnInit {

  userForm: UntypedFormGroup;
  form_submitted: boolean = false;
  show_loading;
  imageFormats = ['image/png', 'image/jpeg', 'image/GIF', 'image/jpg'];
  images: Array<File> = [];
  public dataTransfer = new DataTransfer();
  urls = [];
  public valid = "Choose an image to upload";
  customer_id;
  user_data
  urlFlag = 0;
  FileExceed: boolean = false;
  FileSizeExceed: boolean = false;
  unsupported: boolean = false;
  required: boolean = false;
  currentPath;
  error_msg;
  selectedMember;
  show_error_msg;
  currentPathl2w

  constructor(private fb: UntypedFormBuilder, private apiService: HttpApiService,
    private commonservice: CommonService, private router: Router) {
    this.userForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      imageInput: ['',],
    });
  }
  get f(): any {
    return this.userForm.controls;
  }

  toProfile() {
    this.router.navigateByUrl('membership');
  }

  ngOnInit(): void {

    this.currentPath = location.hash.split('/')[2];
    this.currentPathl2w = location.pathname.split('/')[1];
    this.show_loading = true;
    this.selectedMember = JSON.parse(localStorage.getItem('selectedMember'));
    window.scrollTo(0, 0);
    this.customer_id = localStorage.getItem('customer_id');
    this.apiService.getMemInfo(this.customer_id).subscribe(
      (response: any) => {

        this.show_loading = false;
        this.user_data = response.data;
        this.userForm.get('email').setValue(this.user_data.email);

      },
      errorResponse => {
        this.show_loading = false;
        this.showErrorMessage(this.commonservice.getErrorMessage(errorResponse));
        window.scroll(0,0)
      }
    );
  }


  onSubmit() {
    this.form_submitted = true;
    if (this.images.length > 0) {
          this.show_loading = true;


      if (this.userForm.valid) {
        let date = new Date(this.user_data.birthdate);
        let birthDate =
          (date.getMonth() > 8
            ? date.getMonth() + 1
            : "0" + (date.getMonth() + 1)) +
          "/" +
          (date.getDate() > 9 ? date.getDate() : "0" + date.getDate()) +
          "/" +
          date.getFullYear();
        let postData: any = {};
        postData.updName = "T";
        postData.updAddress = "T";
        postData.updPhone = "T";
        postData.updEmail = "T";
        postData.updBirthdate = "T";
        postData.updMaidenNm = "T";
        postData.updSsNo = "T";
        postData.singleLogin = "F";
        postData.state = this.user_data.state_province
          ? this.user_data.state_province
          : "";
        postData.prefix = this.user_data.prefix ? this.user_data.prefix : "";
        postData.fname = this.user_data.fname ? this.user_data.fname : "";
        postData.init = this.user_data.init ? this.user_data.init : "";
        postData.lname = this.user_data.lname ? this.user_data.lname : "";
        postData.suffix = this.user_data.suffix ? this.user_data.suffix : "";
        postData.addr1 = this.user_data.addr1 ? this.user_data.addr1 : "";
        postData.addr2 = this.user_data.addr2 ? this.user_data.addr2 : "";
        postData.addr3 = this.user_data.addr3 ? this.user_data.addr3 : "";
        postData.city = this.user_data.city ? this.user_data.city : "";
        postData.zip1 = this.user_data.zip1 ? this.user_data.zip1 : "";
        postData.zip2 = this.user_data.zip2 ? this.user_data.zip2 : "";
        postData.country = this.user_data.country ? this.user_data.country : "";
        postData.phone1 = this.user_data.phone1 ? this.user_data.phone1 : "";
        postData.phone2 = this.user_data.phone2 ? this.user_data.phone2 : "";
        postData.email = this.user_data.email ? this.user_data.email : this.userForm.get('email').value;
        postData.birthdate = birthDate ? birthDate : "";
        postData.maiden_name = this.user_data.maiden_name ? this.user_data.maiden_name : "";
        postData.ssNo = this.user_data.ssNo ? this.user_data.ssNo : "";

        sessionStorage.setItem('submitted', 'true');


        let rebateData = new FormData();
        this.images.forEach((ele: File, i) => {
          rebateData.append('images' + i, ele);
        });


        let requestBody = {
          member_id: this.selectedMember?.member_id ? this.selectedMember?.member_id : '',
          branding: this.selectedMember?.branding ? this.selectedMember?.branding : '',
          zip: this.selectedMember?.zip ? this.selectedMember?.zip : '',
          email: postData?.email ? postData?.email : '' ,
          first_name: this.user_data.fname ? this.user_data.fname : '',
          last_name: this.user_data.lname ? this.user_data.lname : '',
          rebate_type:"",
          rebate_description:"",
          
        };

        if(this.currentPathl2w=="gym_healthclub_monthly_fees"){
          requestBody.rebate_type = this.Monthy_gym_rebate.rebateType
          requestBody.rebate_description = this.Monthy_gym_rebate.Terms
        }else if(this.currentPathl2w=="otc_medicines"){
          requestBody.rebate_type = this.otc_rebate.rebateType;
          requestBody.rebate_description = this.otc_rebate.Terms;
        }else if(this.currentPathl2w=="gym_healthclub_initiation_fee"){
          requestBody.rebate_type = this.gym_healthclub_initiation_rebate.rebateType;
          requestBody.rebate_description = this.gym_healthclub_initiation_rebate.Terms;
        }else if(this.currentPathl2w=="vitamins_rebates"){
          requestBody.rebate_type = this.vitamin_rebate.rebateType;
          requestBody.rebate_description = this.vitamin_rebate.Terms;
        }
    
        const jsonBlob = JSON.stringify(requestBody);
        rebateData.append('json_data', jsonBlob);

        if (!this.user_data.email) {

          this.apiService.updateMemProfile(postData, this.user_data.customer_id).subscribe(
            (response: any) => {
              this.form_submitted = false;

              this.apiService.sendRebateEmail(rebateData).subscribe((response) => {
                localStorage.setItem('fromPath', location.hash.split('/')[2]);
                this.router.navigate(['/success']);
              }, errorResponse => {
                this.show_loading = false;
                this.showErrorMessage(this.commonservice.getErrorMessage(errorResponse));
                window.scroll(0,0)
              });
            },
            errorResponse => {
              this.show_loading = false;
              this.showErrorMessage(this.commonservice.getErrorMessage(errorResponse));
              window.scroll(0,0)
            }
          );

        } else {
          this.apiService.sendRebateEmail(rebateData).subscribe((response) => {
            localStorage.setItem('fromPath', location.hash.split('/')[2]);
            this.router.navigate(['/success']);

          },  errorResponse => {
            this.show_loading = false;
            this.showErrorMessage(this.commonservice.getErrorMessage(errorResponse));
            window.scroll(0,0)
          });

        }
      } else {
        this.show_loading = false;
        window.scroll(0,0)
      }

    } else {
      this.required = true;
    }
  }


  deleteImage(i: any) {
    if (i >= 0 && i < this.images.length) {
      this.images.splice(i, 1);
    }

  }
  showErrorMessage(message) {
    setTimeout(() => {
      this.error_msg = message;
      this.show_error_msg = true;
    });
  }


  onImageChangeFromFile($event: any) {
    this.FileSizeExceed = false
    this.unsupported = false
    this.FileExceed = false

    if ($event.target.files && $event.target.files.length < 6 && this.images.length < 6 && ($event.target.files.length + this.images.length) < 6) {
      let files = $event.target.files;

      for (let index = 0; index < files.length; index++) {

        if (this.imageFormats.includes(files[index].type) && files[index].size <= 3e+6) {
          this.images.push(files[index]);

        }
        else {
          if (files[index].size >= 3e+6) {
            this.FileSizeExceed = true
            this.valid = "File size cannot exceed 3 MB."
          } else {
            this.unsupported = true

            this.valid = "Choose an image to upload";
          }

        }
      }

    } else {
      this.FileExceed = true;
      this.valid = "Maximum 5 files are allowed ";
    }
  }



  Monthy_gym_rebate={
    "rebateType":"Gym/Health Club Fee Rebate",
    "Terms":"May not be combined with any other discount or rebate provided through this club. Rebate limited to monthly gym or health club dues or fees only. Max one (1) $10.00 rebate every month up to a total of $120.00 annually. In order to receive your rebate check, you must meet the following requirements: 1) Your qualified purchase must have taken place during the time period indicated on the rebate certificate. 2) You must be an active member of the Program at both the time of purchase and when the rebate request is received by us. 3) You must submit the rebate certificate along with a copy of your original receipts and any requested support materials as proof of purchase. 4) Rebate request must be received within 60 days of purchase. Please allow 3-5 weeks for processing and mailing of your rebate check(s).  Available for purchases within the United States only. Void where prohibited. Limit one (1) periodic rebate up to the amount listed on the rebate certificate per rebate period specified on the rebate certificate per household. Minimum purchase of $5.00 required for rebate processing. Rebate checks are void 90 days after issuance. If you fail to cash/deposit a rebate check prior to its void date, you forfeit and waive all right to payment of the rebate to which the check applies."

  }
  gym_healthclub_initiation_rebate={
    "rebateType":"Gym or Health Club Initiation Fee Rebate",
    "Terms":"May not be combined with any other discount or rebate provided through this club. Rebate limited to new gym or health club initiation fees only. Current gym memberships are excluded. Max one (1) rebate up to $25.00 annually. In order to receive your rebate check, you must meet the following requirements: 1) You must be an active member of the Program at both the time of purchase and when the rebate request is received by us. 2) Your qualified purchase must have taken place during the time period indicated on the rebate certificate. 3) You must submit a copy of your original receipts and any requested support materials as proof of purchase. 4) Rebate request must be received within 60 days of purchase. Please allow 3-5 weeks for processing and mailing of your rebate check(s).  Available for purchases within the United States only. Void where prohibited. Limit one (1) periodic rebate up to the amount listed on the rebate certificate per rebate period specified on the rebate certificate per household. Minimum purchase of $5.00 required for rebate processing. Rebate checks are void 90 days after issuance. If you fail to cash/deposit a rebate check prior to its void date, you forfeit and waive all right to payment of the rebate to which the check applies."

  }
  otc_rebate={
    "rebateType":"Over-the-Counter Medicines Rebate",
    "Terms":"May not be combined with any other discount or rebate provided through this club. Rebate limited to brand name over-the-counter cold, flu, cough and pain relief medications only. Generic and store brands are excluded. Max one (1) $10.00 rebate every two months up to a total of $60.00 annually. In order to receive your rebate check, you must meet the following requirements: 1) You must be an active member of the Program at both the time of purchase and when the rebate request is received by us. 2) Your qualified purchase must have taken place during the time period indicated on the rebate certificate. 3) You must submit a copy of your original receipts and any requested support materials as proof of purchase. 4) Rebate request must be received within 60 days of purchase. Please allow 3-5 weeks for processing and mailing of your rebate check(s).  Available for purchases within the United States only. Void where prohibited. Limit one (1) periodic rebate up to the amount listed on the rebate certificate per rebate period specified on the rebate certificate per household. Minimum purchase of $5.00 required for rebate processing. Rebate checks are void 90 days after issuance. If you fail to cash/deposit a rebate check prior to its void date, you forfeit and waive all right to payment of the rebate to which the check applies."
  }
  vitamin_rebate={
    "rebateType":"Vitamins and Supplements Rebate",
    "Terms":"May not be combined with any other discount or rebate provided through this club. Rebate limited to brand name vitamins and supplements only. Generic and store brands are excluded. Max one (1) $10.00 rebate every two months up to a total of $60.00 annually. In order to receive your rebate check, you must meet the following requirements: 1) You must be an active member of the Program at both the time of purchase and when the rebate request is received by us. 2) Your qualified purchase must have taken place during the time period indicated on the rebate certificate. 3) You must submit a copy of your original receipts and any requested support materials as proof of purchase. 4) Rebate request must be received within 60 days of purchase. Please allow 3-5 weeks for processing and mailing of your rebate check(s).  Available for purchases within the United States only. Void where prohibited. Limit one (1) periodic rebate up to the amount listed on the rebate certificate per rebate period specified on the rebate certificate per household. Minimum purchase of $5.00 required for rebate processing. Rebate checks are void 90 days after issuance. If you fail to cash/deposit a rebate check prior to its void date, you forfeit and waive all right to payment of the rebate to which the check applies."
  }
}
