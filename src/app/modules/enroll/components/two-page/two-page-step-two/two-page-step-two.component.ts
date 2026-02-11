import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-two-page-step-two',
  templateUrl: './two-page-step-two.component.html',
  styleUrls: ['./two-page-step-two.component.scss']
})
export class TwoPageStepTwoComponent implements OnInit {

  constructor(private route: ActivatedRoute, private router: Router) { 
    
  }

  ngOnInit(): void {
    
  }

}
