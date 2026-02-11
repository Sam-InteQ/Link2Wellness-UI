// This file can be replaced during build by using the `fileReplacements` array.
// `ng build --prod` replaces `environment.ts` with `environment.prod.ts`.
// The list of file replacements can be found in `angular.json`.

export const environment = {
  production:true,
  company_id:100,
  website_id:44,
  //Timeout in minutes
  inactive_timeout:30,
  api_server:'https://link2wellness-dev-be.inteqinsights.com/api/v1',
  template_server:'https://clubtemplates-dev-be.inteqinsights.com',
  ga_code:'319243010',
  cancel_code:'CLIENT',
  default_clubcode:'CBWLW',
  default_spanish_clubcode:'CBSLW',
  default_theme:'default',
  is_subdomain:true,
  club_codes:['CBWLW','COMDR'],
  benefits_codes:
    {
      default:['TMED2',
      'UNOARX',
      '25GYMFEE',
      'otc_medicines',
      '60VIT',
      'GYM120',
      'TMED3'
      ],
    },
  client:[
    {
      domain:['link2wellness.payoda.com','link2wellness-dev.inteqinsights.com','link2wellness-qa.inteqinsights.com','www.link2wellness.com'],
      //base url path ex. /amerimark
      subdomain:[],
      clubcode:['CBWLW'],
      theme_name:'default',
    },
    {
      domain:['es.link2wellness.payoda.com','es-link2wellness-dev.inteqinsights.com','es-link2wellness-qa.inteqinsights.com','es.link2wellness.com'],
      //base url path ex. /amerimark
      subdomain:[],
      clubcode:['CBSLW'],
      theme_name:'default',
    }
  ],
  benefits:{
    telemedicine:'TMED2',
    prescription_discounts:'UNOARX',
    gym_healthclub_initiation_fee:'25GYMFEE',
    otc_medicines: '60OTC',
    vitamins_rebates: '60VIT',
    gym_healthclub_monthly_fees: 'GYM120',
    telelmedicine_new: 'TMED3',
    telemdicine_sesame: 'TMED6',
    telemedicine_value_ad: 'TLTMED8'
  },
  benefit_activation_code:'SAVENOW25',
  benefitsRoutes: [
    { benefit: 'telemedicine', benefit_code: 'TMED2', path: 'telemedicine' },
    { benefit: 'prescription_discounts', benefit_code: 'UNOARX', path: 'prescription_discounts' },
    { benefit: 'gym_healthclub_initiation_fee', benefit_code: '25GYMFEE', path: 'gym_healthclub_initiation_fee' },
    { benefit: 'otc_medicines', benefit_code: '60OTC', path: 'otc_medicines' },
    { benefit: 'vitamins_rebates', benefit_code: '60VIT', path: 'vitamins_rebates' },
    { benefit: 'gym_healthclub_monthly_fees', benefit_code: 'GYM120', path: 'gym_healthclub_monthly_fees' },
    { benefit: 'telelmedicine_new', benefit_code: 'TMED3', path: 'telemed' },
    { benefit: 'telemdicine_sesame', benefit_code: 'TMED6', path: 'newtelemed' },
    { benefit: 'telemedicine_value_ad', benefit_code: 'TLTMED8', path: 'telemed_value_ad' },
  ],
  apis:{
    login:'/members/login',
    register:'/members/registrations',
    mem_for_email:'/members/passwords/emails',
    send_reset_email:'/members/passwords/emails',
    email_token_validate:'/members/passwords/emails/validations',
    privacy_terms_data:'/memberships/agreements',
    first_watch_use:'/members/providers/uses',
    cancel_membership:'/memberships/delete',
    activations:'/members/benefits/activations',
    activate:'/members/benefits/activations',
    shop_now:'https://inteq.freecashbackmall.com/',
    retail_shopping_url:'https://savingsmall.savearound.com/',
    grocery_coupons_url:'http://www.premiergrocerysavings.com/',
    gym_member:'https://www.globalfit.com/clients360',
    global_fitv2:'https://www.globalfit.com/savingsdepot',
    agreement:'/memberships/agreements',
    enrollment:'/memberships/enrollments',
    send_rebate_email:'/send_rebate_email',
    validate_token: '/ssotokens/validation',
  },
  languages:[
    { code:'en',label:'English',url:'/en/'},
    { code:'es',label:'Español',url:'/es/'}
  ],
  grocery_savings_pdf : 'https://static.green1020.com/clubs/clubforms/SDGrocery.pdf',
  weight_management_pdf: 'https://static.green1020.com/clubs/clubforms/SDWeightManagement.pdf',
  fun_rebates_pdf: 'https://static.green1020.com/clubs/clubforms/SDFamilyFun.pdf',
  salon_spa_pdf: 'https://static.green1020.com/clubs/clubforms/SD%20SalonSpa.pdf',
  movie_tickets_pdf: 'https://static.green1020.com/clubs/clubforms/SDMovieTickets.pdf',
  sesame_physician: 'https://api.sesamecare.com/identity/enrollment-token/', //need to make this dymanic // add in spreadsheet!


  premiumBenefits: [
    {
      'premium_code': '',
      'premium_long_desc': ''
    }
  ],
  cookieOptions: {
    secure: true
  }
};