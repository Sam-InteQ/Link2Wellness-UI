import { Injectable } from '@angular/core';

@Injectable({
    providedIn: 'root'
})

export class EnrollService { 
    benefits: any[] = [
      {
        title:
          'Cash Back Mall',
        route: '/cashback_mall',
        code: 'PINCBM1',
        content:
          'Unlimited cash back savings at over 1,000 online retailers',
        image: 'benefit-cash-back-mall.jpg'
      },
      {
        title: 'Global Fit',
        route: '/gym_membership',
        code: 'GF-SM',
        content:
          'Save on initiation fees with Global Fit',
        image: 'benefit-global-fit.jpg'
      },
      {
        title: 'Car Rental Discounts (inet up to 25 off)',
        route: '/car_rental_discount',
        code: 'INETCAR',
        content:
          'Up to 25% off Car Rental Discounts (SAVENOW25)',
        image: 'benefit-car-rental.jpg'
      },
      {
        title: 'Hotel Discounts (inet up to 25 off)',
        route: '/hotel_discount',
        code: 'INETHOT',
        content:
          'Up to 25% off Hotel Discounts (SAVENOW25)',
        image: 'benefit-hotels.jpg'
      },
      {
        title: 'Grocery Savings Premier',
        route: '/grocery_savings',
        code: 'GSPRE',
        content:
          'Order Grocery Coupons',
        image: 'benefit-groceries.jpg'
      },
      {
        title: '$240 Annual Weight Management',
        route: '/weight_management',
        code: 'WMR',
        content:
          'Cash Back Rebate',
        image: 'benefit-weight-management.jpg'
      },
      {
        title: 'Everyday Values and Savings',
        route: '/everyday_values',
        code: 'SAVEARND',
        content:
          'Up to 50% at national and local merchants',
        image: 'benefit-everyday-savings.jpg'
      },
      {
        title: 'Up to $100 In Pick Your Fun Rebates',
        route: '/fun_rebates',
        code: '100PYF',
        content:
          "Up to $100 In Pick Your Fun Rebates",
        image: 'benefit-family-fun.jpg'
      },
      {
        title: 'Up to $120Annually in Salon & Spa Rebates',
        route: '/salon_and_spa',
        code: '120SSR',
        content:
          'Cash Back Rebate',
        image: 'benefit-spa.jpg'
      },
      {
        title: 'Up to $240 in Movie Ticket Rebates',
        route: '/movie_rebates',
        code: '240MTR',
        content:
          'Cash Back Rebate',
        image: 'benefit-movies.jpg'
      }];

    constructor() {

    }

    getBenefits() {
        return this.benefits;
    }
}

