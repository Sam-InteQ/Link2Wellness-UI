import { Component, OnInit, HostListener, ViewEncapsulation } from "@angular/core";
import { CommonService } from "../../service/common.service";
import { environment } from "../../../environments/environment";
import { HttpApiService } from "../../service/http-api.service";

@Component({
  selector: 'app-telemedicine',
  templateUrl: './telemedicine.component.html',
  styleUrls: ['./telemedicine.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class TelemedicineComponent implements OnInit {
  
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
    
    this.apiService.getSidValue().subscribe((response: any) => {
      this.show_loading = false;
      let sid = response.data.provider_key;
      this.url = environment.apis.grocery_coupons_url + "?SID=" +sid;
    }, (errorResponse) => {
      this.show_loading = false;
      this.showErrorMessage(this.commonservice.getErrorMessage(errorResponse));      
    });
  }

  save() {
    this.show_loading = true;
    window.open(this.url, '_blank');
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
