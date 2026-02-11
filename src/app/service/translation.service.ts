import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class TranslationService {
  private translations:any = {};
  private currentLang:string = 'en';
  private languageSubject = new BehaviorSubject<string>('en');
  language$ = this.languageSubject.asObservable();

  // constructor(private http: HttpClient) {
  //   const savedLang = localStorage.getItem('lang');
  //   this.currentLang = savedLang ? savedLang : 'en';
  //   if (!savedLang) {
  //     localStorage.setItem('lang', 'en');
  //   }
  //   this.loadTranslation(this.currentLang);
  //   // this.currentLang = localStorage.getItem('lang') || 'en';
  //   // this.loadTranslation(this.currentLang);
  // }

  constructor(private http: HttpClient) {

    if(window.location.href.includes('es.') || window.location.href.includes('es-')) {
      let url_parts = window.location.href.split('/');
      let str = url_parts[url_parts.length - 1];
      if(window.location.href.includes('set_password')) {
        window.location.href = this.removeEsPrefix(window.location.origin) + '/' + str + '&isSpa=1';
      } else {
        window.location.href = this.removeEsPrefix(window.location.origin) + '/ES';
      }
    }

    // Check for language in URL
    const urlLang = this.detectLanguageFromUrl();
    
    // Set language based on URL or fallback to saved language
    if (urlLang) {
      this.currentLang = urlLang;
      localStorage.setItem('lang', urlLang); // Update localStorage with URL language
    } else {
      // Use saved language or fallback to 'en'
      this.currentLang = localStorage.getItem('lang') || 'en';
    }
  
    this.loadTranslation(this.currentLang);
  }

  private removeEsPrefix(input) {
    return input.replace(/\bes[-.]/g, '');
  }

  private detectLanguageFromUrl(): string | null {
    if(window.location.href.includes('isSpa=1')) {
      return 'es';
    }
    const pathLang = window.location.pathname.split('/')[1].toLocaleLowerCase();// Get the first path segment
    const isESDomain = (window.location.hostname.startsWith("es.") || window.location.hostname.startsWith("es-"));
    
    return (isESDomain || pathLang === 'es') ? "es" : null; // Check if it's a supported language
  }

  loadTranslation(lang:string):void{
    this.http.get(`./assets/i18n/${lang}.json`).subscribe((data: any) => {
      this.translations = data;
      this.languageSubject.next(lang);
    });
  }

  setLanguage(lang: string): void {
    console.log(`Setting language to ${lang}`);
    this.currentLang = lang;
    localStorage.setItem('lang', lang);
    this.loadTranslation(lang);
  }
  getCurrentLanguage(): string {
    return this.currentLang;
  }
  translate(key: string): string {
    return this.getValueFromKey(this.translations, key) || key;
  }

  private getValueFromKey(obj: any, key: string): any {
    return key.split('.').reduce((acc, part) => acc && acc[part], obj);
  }
}
