import { Component, OnInit, Input } from '@angular/core';
import { EnrollService } from 'src/app/modules/enroll/services/enroll.service';
import { environment } from '../../../../../../environments/environment';

@Component({
  selector: 'app-all-benefits',
  templateUrl: './all-benefits.component.html',
  styleUrls: ['./all-benefits.component.scss']
})
export class AllBenefitsComponent implements OnInit {
  @Input() showTitle = true;
  client_name: any;
  client_benefit: any;
  benefits: any[] = [];

  constructor(private enrollService: EnrollService) { }

  ngOnInit(): void {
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
