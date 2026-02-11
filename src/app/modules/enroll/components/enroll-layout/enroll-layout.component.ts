import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CommonService } from 'src/app/service/common.service';
import { environment } from 'src/environments/environment';
import { EnrollService } from '../../services/enroll.service';

@Component({
  selector: 'app-enroll-layout',
  templateUrl: './enroll-layout.component.html',
  styleUrls: ['./enroll-layout.component.scss']
})
export class EnrollLayoutComponent implements OnInit {
  
  isTwoStepComplete: boolean = false;
  benefitsImageBaseUrl: string = '../../assets/common/images';
  client_name = '';
  benefits = [];
  client_benefit =[];
  
  constructor(private commonService: CommonService, private activatedRoute: ActivatedRoute, 
    private router: Router, private enrollService: EnrollService) {
    
  }

  setNavigationTypes() {
    if(location.pathname.split('/').includes('twopage') && 
    location.pathname.split('/').includes('step2')) {
       this.isTwoStepComplete = true;
    }
    else {
      this.isTwoStepComplete = false;
    }
  }

  ngOnInit(): void {
    this.router.events.subscribe(() => {
        this.setNavigationTypes();
    });
    this.setNavigationTypes();
    let basePath = location.pathname.split('/');
    this.client_name = basePath[1].toLowerCase();
    if(environment.benefits_codes[this.client_name])
    this.client_benefit = environment.benefits_codes[this.client_name];
    else
    this.client_benefit = environment.benefits_codes['default'];
    let benefitsLists = this.enrollService.getBenefits();
    benefitsLists.forEach((benefit) => { 
      if(this.client_benefit.indexOf(benefit.code) >=0 ){
        this.benefits.push(benefit);
      }
    });
  }

}
