import { Component, OnInit, HostListener, ViewEncapsulation } from "@angular/core";
import { ActivatedRoute, Router }  from '@angular/router';
import { CommonService } from "../../service/common.service";
import { environment } from "../../../environments/environment";
import { HttpApiService } from "../../service/http-api.service";

@Component({
  selector: 'app-newtelemedicine',
  templateUrl: './newtelemedicine.component.html',
  styleUrls: ['./newtelemedicine.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class NewTelemedicineComponent implements OnInit {
  
  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  success_msg: string;
  environment = environment;
  url;
  isSpanish : boolean = false;
  payload;
  customer_id;

  enrollment_dt;
  legacyReferenceDate: any = new Date('2024-02-15');
  isLegacyMember: boolean = false;

  legacyAlertExpiry: any = new Date('2024-06-15');
  showLegacyAlert: boolean = false;

  telemed_type: string = '';

  sesame_url;

  constructor(
    private apiService: HttpApiService,
    private commonservice: CommonService,
    private route: ActivatedRoute, 
    private router: Router
  ) {
    window.scroll({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }

  ngOnInit() {
    if(this.route.snapshot.data['ben_code'] === this.environment.benefits.telemedicine_value_ad)
      this.telemed_type = 'valuead' 
    else if (this.route.snapshot.data['ben_code'] === this.environment.benefits.telemdicine_sesame) 
      this.telemed_type = 'sesame'

    this.customer_id = localStorage.getItem('customer_id');

    this.enrollment_dt = new Date(localStorage.getItem('enrollment_dt'));;
    this.isLegacyMember = this.isBefore(this.enrollment_dt, this.legacyReferenceDate);
    this.showLegacyAlert = this.isBefore(new Date(), this.legacyAlertExpiry);

    var url = localStorage.getItem('isSpanish');
    if(url == 'true') {
      this.isSpanish = true;
    }
    else {
      this.isSpanish = false;
    }

    this.physician_access();
  }

  isBefore(date1, date2) {
    return date1 < date2;
  }

  save() {
    this.show_loading = true;
    this.apiService.getSidValue().subscribe((response: any) => {
      this.show_loading = false;
      let sid = response.data.provider_key;
      const url = environment.apis.grocery_coupons_url + "?SID=" +sid;
      window.open(url, '_blank');
    }, (errorResponse) => {
      this.show_loading = false;
      this.showErrorMessage(this.commonservice.getErrorMessage(errorResponse));      
    });

  }

  physician_access() {
    this.show_loading = true
    // window.open(this.sesame_physician, '_blank');
    this.payload = {
      "customer_id": this.customer_id,
      "type": this.telemed_type
    }
    this.apiService.get_sesame_sso_token(this.payload).subscribe((res:any)=>{
    const url = environment.sesame_physician + res.token;
    //window.open(url, '_blank');
    this.sesame_url = url;
    this.show_loading = false
    
    },errorResponse => {
      this.showErrorMessage(this.commonservice.getErrorMessage(errorResponse));
      this.show_loading = false;
    })
  }

  open_sesame(){
    window.open(this.sesame_url,'_blank');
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
