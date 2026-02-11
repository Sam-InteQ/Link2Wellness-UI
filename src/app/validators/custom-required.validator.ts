import { AbstractControl, ValidatorFn } from '@angular/forms';

/** Show error for input field with only spaces entered */
export function customRequiredValidator(): ValidatorFn {
  return (control: AbstractControl): {[key: string]: any} | null => {
    if(control.value && control.value.trim() === '') {
      return { 'customRequired': true };
    }
    return null;
  };
}


