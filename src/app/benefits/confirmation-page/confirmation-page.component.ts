import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-confirmation-page',
  templateUrl: './confirmation-page.component.html',
  styleUrls: ['./confirmation-page.component.scss']
})
export class ConfirmationPageComponent implements OnInit {

  currenPath;
  constructor() { }

  ngOnInit(): void {
    this.currenPath= localStorage.getItem('fromPath');
   
    
  }
  
  ngOnDestroy(){
      sessionStorage.removeItem('submitted');
  }

}
