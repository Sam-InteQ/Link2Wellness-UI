import { Component, OnInit, HostListener, TemplateRef } from '@angular/core';
import { CommonService } from "./../service/common.service";
import { environment } from "./../../environments/environment";
import { HttpApiService } from "./../service/http-api.service";
import { BsModalService, BsModalRef } from 'ngx-bootstrap/modal';
import { TranslationService } from '../service/translation.service';


@Component({
  selector: 'app-membership',
  templateUrl: './membership.component.html',
  styleUrls: ['./membership.component.scss']
})
export class MembershipComponent implements OnInit {

  links: any[] = [];
  member_data: any = {
    member_id: "328003181",
    acc_no: "0000",
    date: "12/13/2018",
    bill_amt: "$14.95",
    bill_freq: "MONTHLY",
    payment_type: "NO PAY"
  };
  modalRef: BsModalRef;
  show_email_error: boolean = false;
  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  success_msg: string;
  is_edit: boolean;
  customer_id;
  // url;
  lang;
  is_single_benefit;
  single_benefit_code;
  is_telemed_value_ad;
  environmentVars: any = environment;
  telemed_val_ad;
  club_code;

  constructor(
    private apiService: HttpApiService,
    private commonservice: CommonService,
    private modalService: BsModalService,
    private translationService: TranslationService
  ) {
    this.commonservice.isSingleBenefitEmitted$.subscribe(data => {
      if(localStorage.getItem('is_single_benefit') && localStorage.getItem('is_single_benefit') == 'true') 
          this.is_single_benefit = true;
        else if(localStorage.getItem('is_single_benefit') && localStorage.getItem('is_single_benefit') == 'false')
          this.is_single_benefit = false;
          else if(!localStorage.getItem('is_single_benefit'))
            this.is_single_benefit = data;
    })
   }

  ngOnInit() {
    window.scrollTo(0, 0);
    this.telemed_val_ad =  localStorage.getItem("TELEMED_VAL_AD");
    this.club_code = localStorage.getItem("club_code");
    this.lang = localStorage.getItem('lang');
    this.updateBreadcrumbLinks(); 
    this.translationService.language$.subscribe(lang => {
      this.lang = localStorage.getItem('lang');
      this.updateBreadcrumbLinks();
    });
    

    this.is_single_benefit = localStorage.getItem('is_single_benefit');
    if(this.is_single_benefit == 'true') {
      this.is_single_benefit = true;
      this.single_benefit_code = JSON.parse(localStorage.getItem('benefit_list'))[0]?.benefit_code
      if(this.single_benefit_code == this.environmentVars.benefits.telemedicine_value_ad) 
        this.is_telemed_value_ad = true
      else 
        this.is_telemed_value_ad = false
    }
    else if(this.is_single_benefit == 'false')
      this.is_single_benefit = false;

    this.customer_id = localStorage.getItem('customer_id');
    this.show_loading = true;
    this.apiService.getMemInfo(this.customer_id).subscribe(
      (response: any) => {
        this.show_loading = false;
        localStorage.setItem("selectedMember", JSON.stringify(response.data));
        this.commonservice.setMembershipDetails(response.data);
        this.member_data = response.data;
        if(this.lang == 'es') {
          if((this.member_data.promo_type).toUpperCase() == 'MONTHLY')
          this.member_data.promo_type = 'MENSUAL';
          else if((this.member_data.promo_type).toUpperCase() == 'ANNUAL') {
            this.member_data.promo_type = 'ANUAL';
          }
        }
        if(this.lang == 'es') {
          if((this.member_data.credit_grantor).toLowerCase().includes('checking')) {
            this.member_data.credit_grantor = 'De Cheques';
          }
        }
      },
      errorResponse => {
        this.show_loading = false;
        this.showErrorMessage(
          this.commonservice.getErrorMessage(errorResponse)
        );
      }
    );
  }

  openModal(template: TemplateRef<any>, size?) {
    let modalSize = size ? size : 'modal-md'
    this.modalRef = this.modalService.show(template, Object.assign({}, { class: modalSize }));
  }

  closeModal() {
    this.modalRef.hide();
  }

  getUpdatedProfile() {
    this.show_loading = true;
    this.apiService.getMemInfo(this.customer_id).subscribe(
      (response: any) => {
        this.show_loading = false;
        this.member_data = response.data;
        if(this.lang == 'es') {
          if(this.member_data.promo_type == 'MONTHLY')
          this.member_data.promo_type = 'MENSUAL';
          else if(this.member_data.promo_type == 'ANNUAL') {
            this.member_data.promo_type = 'ANUAL';
          }
        }
        this.commonservice.setMembershipDetails(response.data);
        this.commonservice.setSelectedMembership(response.data[0]);
        localStorage.setItem("selectedMember", JSON.stringify(response.data));
        if(this.lang == 'es') {
          this.success_msg = "Perfil de miembro actualizado con éxito.";
        }
        else {
          this.success_msg = "Member profile successfully updated.";
        }
        this.commonservice.emitMemberDetails();
        window.scrollTo(0, 0);
        this.modalRef.hide();
      },
      errorResponse => {
        this.show_loading = false;
        this.showErrorMessage(
          this.commonservice.getErrorMessage(errorResponse)
        );
      }
    );
  }
  updateBreadcrumbLinks(){
    this.links = [
      { name: this.translationService.translate('bread_crumbs.home'), url: '' },
      { name: this.translationService.translate('bread_crumbs.membership'), url: '/membership' },
    ];
    console.log(this.links);
    
  }


  showSuccessMessage(event) {
    window.scrollTo(0, 0);
    this.modalRef.hide();
    setTimeout(()=> {
      this.success_msg = event.data;
    });
  }

  showErrorMessage(message) {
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

}
