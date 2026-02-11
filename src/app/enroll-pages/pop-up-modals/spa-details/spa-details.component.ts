import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-spa-details',
  templateUrl: './spa-details.component.html',
  styleUrls: ['./spa-details.component.scss']
})
export class SpaDetailsComponent implements OnInit {
  @Input() showTitle = true;

  constructor() { }

  ngOnInit(): void {
  }

}
