import { AbstractControl, ValidatorFn } from '@angular/forms';

/** Show error for input field with only spaces entered */
export function customPhoneDigitValidator(): ValidatorFn {
return (control: AbstractControl): {[key: string]: any} | null => {
if(control.value.trim().length === 10) {
let value = control.value.trim();
let flag = 0;
value.split('').forEach((val)=>{
if (value[0] !== val){
flag++;
}
});
if(flag === 0) {
return { 'customPhoneDigit': true };
}
}
return null;
};
}