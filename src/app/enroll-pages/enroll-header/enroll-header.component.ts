import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute} from '@angular/router';
import { CommonService} from '../../service/common.service';

@Component({
  selector: 'app-enroll-header',
  templateUrl: './enroll-header.component.html',
  styleUrls: ['./enroll-header.component.scss']
})
export class EnrollHeaderComponent implements OnInit {

  
  primaryLogoPath = '';
  clientName: any;
  constructor(private router: Router, private route: ActivatedRoute,public commonService: CommonService) {
    this.commonService.clientChangeEmitted$.subscribe(data => {
      let clientContent = this.commonService.getBenefitContent();
      if(clientContent && clientContent.length>0){
       this.clientName = this.commonService.getBenefitContent()[0].clientName;
     }
   });

  }

  ngOnInit(): void {
    this.primaryLogoPath = '../../assets/' + this.commonService.getSelectedClient() + '/images/logo_web.png';
    let clientContent = this.commonService.getBenefitContent();
    if(clientContent && clientContent.length>0){
      this.clientName = this.commonService.getBenefitContent()[0].clientName;
    }
  }

  goToHome() {
    let url = location.pathname.split("/");
    url.shift();
    url[1] = 'enroll';
    this.router.navigate(url, {queryParams: { offer_code: localStorage.getItem('enroll_offer_code')}});
  }

}
