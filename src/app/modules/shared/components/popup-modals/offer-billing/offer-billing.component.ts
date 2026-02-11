import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'app-offer-billing',
  templateUrl: './offer-billing.component.html',
  styleUrls: ['./offer-billing.component.scss']
})
export class OfferBillingComponent implements OnInit {
  @Input() showTitle = true;
  @Input() agreeData;

  constructor() { }

  ngOnInit(): void {
  }

}
