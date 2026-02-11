import { Component, ViewChild, OnInit } from '@angular/core';
import { ModalDirective } from 'ngx-bootstrap/modal';
import { CommonService } from '../../../service/common.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-popup-modal',
  templateUrl: './popup-modal.component.html',
  styleUrls: ['./popup-modal.component.scss']
})
export class PopupModalComponent implements OnInit {

  @ViewChild('childModal', {static: false}) public childModal: ModalDirective;
  page = {
    title: ''
  };

  constructor(private commonservice: CommonService, private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {
  
  }

  show(): void{
    this.childModal.show();
  }
  hide(): void{
    if (this.page.title === 'thanks') {
      let url = location.pathname.split("/");
      url.shift();
      url[1] = 'enroll';
      this.router.navigate(url, {queryParams: { offer_code: localStorage.getItem('enroll_offer_code')}});
      } 
    else {
      this.childModal.hide();
    }
  }

 onModalShow(): void {
   this.commonservice.emitLoginShown();
 }

 onModalHide(): void {
   if (this.page.title === 'thanks') {
    let url = location.pathname.split("/");
    url.shift();
    url[1] = 'enroll';
    this.router.navigate(url, {queryParams: { offer_code: localStorage.getItem('enroll_offer_code')}});
   }
 }

}
