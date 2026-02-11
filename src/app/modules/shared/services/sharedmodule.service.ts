import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';

@Injectable({
    providedIn: 'root'
})

export class SharedModuleService {
    agreement: any = [];
    broadCastAgreement$ = new Subject();

    setAgreement(offerCode: string, agreement: any) {
      this.agreement[offerCode] = agreement;
      this.broadCastAgreement$.next(agreement);
    }

    getAgreement(offerCode): any {
        return this.agreement[offerCode];
    }
}

