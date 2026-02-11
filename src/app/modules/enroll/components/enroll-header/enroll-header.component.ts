import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from 'src/app/service/common.service';

@Component({
  selector: 'app-enroll-header',
  templateUrl: './enroll-header.component.html',
  styleUrls: ['./enroll-header.component.scss']
})
export class EnrollHeaderComponent implements OnInit {
  
  primaryLogoPath: string = '';
  constructor(private commonService: CommonService, private router: Router) { }

  ngOnInit(): void {
    this.primaryLogoPath = '../../assets/' + this.commonService.getSelectedClient() + '/images/L2W_Logo.png';
  }

  navigate() {
    let url = location.pathname.split("/");
    url.shift();
    url[3] = 'step1';
    this.router.navigate(url, {queryParams: { offer_code: localStorage.getItem('enroll_offer_code')}}); 
  }

}
