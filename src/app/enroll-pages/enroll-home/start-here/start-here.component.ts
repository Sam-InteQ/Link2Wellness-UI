import { Component, OnInit } from '@angular/core';
import { Router, ActivatedRoute} from '@angular/router';
import { UntypedFormBuilder, UntypedFormGroup, Validators } from '@angular/forms';
import { customRequiredValidator } from '../../../validators/custom-required.validator';

@Component({
  selector: 'app-start-here',
  templateUrl: './start-here.component.html',
  styleUrls: ['./start-here.component.scss']
})
export class StartHereComponent implements OnInit {

  startHereForm: UntypedFormGroup;
  user_data: any = {};
  form_submitted: boolean;
  space_error: any = {};
  show_email_error: boolean = false;
offer_code;
current_url;
  constructor(private router: Router, private route: ActivatedRoute, private formBuilder: UntypedFormBuilder) {
    this.formValidation();
  }

  ngOnInit(): void {
    this.show_email_error = false;
    this.route.queryParams.subscribe(url => {
      this.offer_code = url.offer_code;
    });
    if(this.offer_code){
      localStorage.setItem('enroll_offer_code',this.offer_code);
    }
  }

  formValidation(): void {
    /** Form Validation */
    this.startHereForm = this.formBuilder.group({
      firstName: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z ]*$/), customRequiredValidator()]],
      lastName: ['', [Validators.required, Validators.maxLength(40), Validators.pattern(/^[a-zA-Z ]*$/), customRequiredValidator()]],
      email: ['', [Validators.required, Validators.maxLength(80), Validators.pattern(/^[_a-zA-Z0-9!#\$%&/'\*\+/=\?\^_`\{\|}~-]+(\.[_a-zA-Z0-9!#\$%&'\*\+/=\?\^_`\{\|}~-]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*(\.[a-zA-Z]{2,4})$/)]],
    });
  }

  // convenience getter for easy access to form fields
  get f(): any {
    return this.startHereForm.controls;
  }

  continueForm(form): void {
    this.form_submitted = true;
    const enrollData = {
      firstName: this.f.firstName.value.trim(),
      lastName: this.f.lastName.value.trim(),
      email: this.f.email.value.trim()
    };
    if (!form.valid) {
      return;
    } else{
      localStorage.setItem('enroll_data', JSON.stringify(enrollData));
      if (this.route.snapshot.params['company']) {
        let url = location.pathname.split("/");
        url.shift();
        url[1] = 'enroll_complete';
        this.router.navigate(url);

      } else  {
        this.router.navigate(['/404']);
      }
    }
  }

  setSpaceError(value, field): void {
    if (value) {
      value = value.trim();
    }
    this.space_error[field] = (value === '') ? true : false;
  }


}
