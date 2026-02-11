import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonService } from '../../service/common.service';
import { PopupModalComponent } from '../pop-up-modals/popup-modal/popup-modal.component';
import { environment } from '../../../environments/environment';
import { Router, ActivatedRoute} from '@angular/router';

@Component({
  selector: 'app-enroll-home',
  templateUrl: './enroll-home.component.html',
  styleUrls: ['./enroll-home.component.scss']
})
export class EnrollHomeComponent implements OnInit {
  @ViewChild('spaDetailsModal', { static: false }) spaDetailsModal: PopupModalComponent;

  clientContent: any;
  isShow = false;
  envVars = environment;
  client_name: any;
  client_benefit: any;

  constructor(private router: Router, private route: ActivatedRoute, public commonService: CommonService) { 
    this.commonService.clientChangeEmitted$.subscribe(data => {
      this.clientContent = this.commonService.getBenefitContent();
    });
  }

  ngOnInit(): void {
    this.clientContent = this.commonService.getBenefitContent();
    let basePath = location.pathname.split('/');
    this.client_name = basePath[1].toLowerCase();
    if(this.envVars.benefits_codes[this.client_name])
    this.client_benefit = this.envVars.benefits_codes[this.client_name];
    else
    this.client_benefit = this.envVars.benefits_codes['default'];
  }
  

  isValidBenefit(code) {
    if(this.client_benefit.indexOf(code)>=0) {
      return true;
    }
    else {
      return false;
    }

  }

  getBenefitLength(){
    let bList = this.client_benefit;
      if(bList && bList.length === 4){
        return true;
      } else {
        return false;
      }
  }

}
