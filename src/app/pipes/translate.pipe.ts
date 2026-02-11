import { Pipe, PipeTransform } from '@angular/core';
import { TranslationService } from '../service/translation.service';


@Pipe({
  name: 'translate',
  pure:false
})
export class TranslatePipe implements PipeTransform {
 
  constructor(private translationService: TranslationService) {}

  // transform(value: string,): string {
  //   const translation = this.translationService.translate(value);
  //   return translation;
   
  // }
  transform(value: string, placeholders: { [key: string]: string }): string {
    let translatedValue = this.translationService.translate(value);
    for (const key in placeholders) {
      if (placeholders.hasOwnProperty(key)) {
        translatedValue = translatedValue.replace(new RegExp(`{${key}}`, 'g'), placeholders[key]);
      }
    }
    return translatedValue;
  }

}
