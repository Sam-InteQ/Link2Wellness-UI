import { Component, OnInit } from '@angular/core';
import { TranslationService } from '../service/translation.service';

@Component({
  selector: 'app-page-not-found',
  templateUrl: './page-not-found.component.html',
  styleUrls: ['./page-not-found.component.scss']
})
export class PageNotFoundComponent implements OnInit {

  url: any;
  isSpanish: boolean = false;
  lang;

  constructor(private translationService: TranslationService) { }

  ngOnInit() {

    this.translationService.language$.subscribe(lang => {
      this.lang = localStorage.getItem('lang');

    });
    this.lang = localStorage.getItem('lang');
    if(this.lang == 'es') {
      this.isSpanish = true;
    }
    else {
      this.isSpanish = false
    }
  }

}
