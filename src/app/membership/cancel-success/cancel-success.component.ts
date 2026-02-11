import { Component, OnInit } from '@angular/core';
import { TranslationService } from 'src/app/service/translation.service';

@Component({
  selector: 'app-cancel-success',
  templateUrl: './cancel-success.component.html',
  styleUrls: ['./cancel-success.component.scss']
})
export class CancelSuccessComponent implements OnInit {

  custNo: string;
  links: any[] = [];
  phonenum_param = {'phonenum_value': ''};

  constructor(public translationService: TranslationService) { }

  ngOnInit(): void {
    // var url = localStorage.getItem('isSpanish');
    var lang = localStorage.getItem('lang');
    this.translationService.language$.subscribe(lang => {
      this.updateBreadcrumbLinks();
    });
    this.updateBreadcrumbLinks();


    // if(url == 'true') {
    //   this.links = [{name: 'Inicio', url: ""}, {name:  'MEMBRESÍA CANCELADA'}];
    // }
    // else {
    //   this.links =  [{name: 'HOME', url: ""}, {name: 'MEMBERSHIP CANCELLED'}];
    // }
    this.custNo = localStorage.getItem('cust_no');
    this.phonenum_param.phonenum_value = this.custNo;
  }
  updateBreadcrumbLinks(){
    this.links = [
      { name: this.translationService.translate('bread_crumbs.home'), url: '' },
      { name: this.translationService.translate('bread_crumbs.membership'), url: '/membership' },
      { name: this.translationService.translate('bread_crumbs.cancel_mem'), url: '/cancel_membership' },
      { name: this.translationService.translate('bread_crumbs.cancel_success'), url: '/cancel_success' },
    ];
    
  }


}
