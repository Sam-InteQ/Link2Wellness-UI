import { Component, OnInit, HostListener, ViewEncapsulation } from "@angular/core";
import { CommonService } from "../../service/common.service";
import { environment } from "../../../environments/environment";
import { HttpApiService } from "../../service/http-api.service";

@Component({
  selector: 'app-telemedicine-benefit2',
  templateUrl: './telemedicine-benefit2.component.html',
  styleUrls: ['./telemedicine-benefit2.component.scss']
})
export class TelemedicineBenefit2Component implements OnInit {

  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  success_msg: string;
  environment = environment;
  url;
  isSpanish : boolean = false;

  constructor(
    private apiService: HttpApiService,
    private commonservice: CommonService
  ) {
    window.scroll({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }

  ngOnInit() {
    var url = localStorage.getItem('isSpanish');
    if(url == 'true') {
      this.isSpanish = true;
    }
    else {
      this.isSpanish = false;
    }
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
