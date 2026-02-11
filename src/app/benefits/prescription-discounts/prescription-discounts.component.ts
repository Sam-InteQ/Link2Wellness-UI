import { Component, OnInit, HostListener,ViewEncapsulation } from "@angular/core";
import { CommonService } from "../../service/common.service";
import { environment } from "../../../environments/environment";
import { HttpApiService } from "../../service/http-api.service";

@Component({
  selector: 'app-prescription-discounts',
  templateUrl: './prescription-discounts.component.html',
  styleUrls: ['./prescription-discounts.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class PrescriptionDiscountsComponent implements OnInit {

  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  success_msg: string;
  isSpanish : boolean = false;
  url;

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
    var lang = localStorage.getItem('lang');
    if(lang == 'en') {
      this.isSpanish = true;
    }
    else {
      this.isSpanish = false;
    }
    this.url = 'https://www.CareingtonRxCard.com'
  }

  save() {
    this.show_loading = true;
    window.open(this.url, '_blank');
    this.show_loading = false;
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
