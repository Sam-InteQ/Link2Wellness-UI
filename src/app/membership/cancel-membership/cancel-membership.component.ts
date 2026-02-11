import { Component, OnInit } from '@angular/core';
import { HttpApiService } from '../../service/http-api.service';
import { environment } from '../../../environments/environment';
import { Router } from '@angular/router';
import { CommonService } from '../../service/common.service';
import { TranslationService } from 'src/app/service/translation.service';

@Component({
  selector: 'app-cancel-membership',
  templateUrl: './cancel-membership.component.html',
  styleUrls: ['./cancel-membership.component.scss'],
})
export class CancelMembershipComponent implements OnInit {
  envVars: any = environment;
  links: any[] = [];
  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  agreeTermsFlag: boolean = false;
  submitted: boolean = false;
  customerId;
  phoneNumber: any;
  phonenum_param = {'phonenum_value': ''};

  constructor(
    private apiService: HttpApiService,
    private router: Router,
    private commonservice: CommonService,
    private translationService: TranslationService
  ) {}

  ngOnInit() {
    this.getAgreements();
    this.customerId = localStorage.getItem('customer_id');
    // var url = localStorage.getItem('isSpanish');
    var lang = localStorage.getItem('lang');
    this.translationService.language$.subscribe(lang => {
      this.updateBreadcrumbLinks();
    });
    this.updateBreadcrumbLinks();

    // if(url == 'true') {
    //   this.links = [{name: 'Inicio', url: ""}, {name:  'CANCELAR MEMBRESÍA'}];
    // }
    // else {
    //   this.links = [{ name: 'HOME', url: '' }, { name: 'CANCEL MEMBERSHIP' }];
    // }
  }

  cancelMembership() {
    // stop here if form is invalid
    this.submitted = true;
    if (this.agreeTermsFlag) {
      this.show_loading = true;
      const payload: any = {
        companyId: this.envVars.company_id,
        websiteId: this.envVars.website_id,
        clubCode: localStorage.getItem('club_code'),
        cancelCode: this.envVars.cancel_code,
        cancDttm: null,
      };
      this.apiService.cancelMembership(this.customerId, payload).subscribe(
        (response: any) => {
          this.show_loading = false;
          this.signoutSubmit();
        },

        (errorResponse) => {
          this.show_loading = false;
          this.showErrorMessage(
            this.commonservice.getErrorMessage(errorResponse)
          );
        }
      );
    } else {
      this.show_loading = false;
      return false;
    }
  }
  updateBreadcrumbLinks(){
    this.links = [
      { name: this.translationService.translate('bread_crumbs.home'), url: '' },
      { name: this.translationService.translate('bread_crumbs.membership'), url: '/membership' },
      { name: this.translationService.translate('bread_crumbs.cancel_mem'), url: '/cancel_membership' },
    ];
    
  }

  getAgreements(): void {
    this.show_loading = true;
    this.apiService.agreementOffer(localStorage.getItem("customer_id"))
      .subscribe(
        (response: any) => {
          this.show_loading = false;
          this.phoneNumber = response.data.cs_nbr;
          this.phonenum_param.phonenum_value = this.phoneNumber;
          localStorage.setItem('cust_no', response.data.cs_nbr);
        },
        (errorResponse) => {
          this.show_loading = false;
          this.showErrorMessage(
            this.commonservice.getErrorMessage(errorResponse)
          );
        }
      );
  }

  showErrorMessage(message) {
    this.error_msg = message;
    this.show_error_msg = true;
    window.scrollTo(0, 0);
  }

  signoutSubmit() {
    this.commonservice.clearSession();
    localStorage.removeItem('selectedMember');
    localStorage.removeItem('customer_id');
    localStorage.removeItem('logged_in');
    localStorage.removeItem('subscription');
    this.router.navigate(['cancel_success']);
  }
}
