import { Component, OnInit, HostListener,ViewEncapsulation } from "@angular/core";
import { CommonService } from "../../service/common.service";
import { environment } from "../../../environments/environment";
import { HttpApiService } from "../../service/http-api.service";
import { TranslationService } from "src/app/service/translation.service";

@Component({
  selector: 'app-gym-healthclub-fee',
  templateUrl: './gym-healthclub-fee.component.html',
  styleUrls: ['./gym-healthclub-fee.component.scss'],
  encapsulation: ViewEncapsulation.None
})
export class GymHealthclubFeeComponent implements OnInit {

  show_loading: boolean = false;
  error_msg: string;
  show_error_msg: boolean;
  success_msg: string;
  isSpanish : boolean = false;
  url;
  lang;
  constructor(
    private apiService: HttpApiService,
    private commonservice: CommonService,
    private translationService: TranslationService
  ) {
    window.scroll({
      top: 0,
      left: 0,
      behavior: "smooth"
    });
  }

  ngOnInit() {
    this.translationService.language$.subscribe(lang => {
      this.lang = localStorage.getItem('lang');
      this.link();
    });
    this.lang = localStorage.getItem('lang');
    this.link()
    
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

  link(){
    if(this.lang == 'es') {
      this.isSpanish = true;
      this.url = "../../../pdfs/Gym_or_Health_Club_Initiation_Fees_Rebate_esp.pdf"
    }
    else {
      this.isSpanish = false;
      this.url = "../../../pdfs/Gym_or_Health_Club_Initiation_Fees_Rebate_v2.pdf";
    }
  }
  


}
