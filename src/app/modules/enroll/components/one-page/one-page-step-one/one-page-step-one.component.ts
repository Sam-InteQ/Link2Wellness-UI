import { Component, OnInit, ViewChild } from '@angular/core';
import { PopupModalComponent } from 'src/app/modules/shared/components/popup-modals/popup-modal/popup-modal.component';
import { SharedModuleService } from 'src/app/modules/shared/services/sharedmodule.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-one-page-step-one',
  templateUrl: './one-page-step-one.component.html',
  styleUrls: ['./one-page-step-one.component.scss']
})
export class OnePageStepOneComponent implements OnInit {
  
  isShow: boolean;
  premiumBenefitInfo: any = null;
  fetchingBenefits: boolean = false;
  @ViewChild('offerBenefits', { static: false }) offerBenefits: PopupModalComponent;

  constructor(private sharedModService: SharedModuleService) { }

  ngOnInit(): void {
    this.fetchingBenefits = true;
    this.sharedModService.broadCastAgreement$.subscribe((agreement) => {
       this.fetchingBenefits = false;
       this.renderPremiumBenefits(agreement);
    }, () => {
      this.fetchingBenefits = false;
    });
  }

  renderPremiumBenefits(agreement) {
    this.premiumBenefitInfo = environment.premiumBenefits.filter((benefit: any) => 
    benefit.premium_code === agreement.premium_code);
    if(this.premiumBenefitInfo.length > 0) {
      this.premiumBenefitInfo[0]['premium_desc'] = agreement.premium_desc;
      this.premiumBenefitInfo =  this.premiumBenefitInfo[0];
    }
  }

}
