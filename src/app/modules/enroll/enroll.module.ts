import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { EnrollLayoutComponent } from './components/enroll-layout/enroll-layout.component';
import { RouterModule, Routes, UrlSegment } from '@angular/router';
import { SharedModule } from '../shared/shared.module';
import { EnrollhomeComponent } from './components/enroll-home/enroll-home.component';
import { TwoPageStepOneComponent } from './components/two-page/two-page-step-one/two-page-step-one.component';
import { TwoPageStepTwoComponent } from './components/two-page/two-page-step-two/two-page-step-two.component';
import { OnePageStepOneComponent } from './components/one-page/one-page-step-one/one-page-step-one.component';
import { FormsModule, ReactiveFormsModule }   from '@angular/forms';
import { EnrollHeaderComponent } from './components/enroll-header/enroll-header.component';
import { PageNotFoundComponent } from '../shared/components/page-not-found/page-not-found.component';


const routes: Routes = [
   {
     path: '',
     component: EnrollhomeComponent,
     children: [
       {
        path: '',
        component: EnrollLayoutComponent,
        children: [
          {
            path: 'onepage/step1',
            children: [
              {
                path: '**',
                component: OnePageStepOneComponent
              }
            ]
          },
          {
            path: 'twopage/step1',
            children: [
              {
                path: '**',
                component: TwoPageStepOneComponent
              }
            ]
          },
          {
            path: 'twopage/step2',
            children: [
              {
                path: '**',
                component: TwoPageStepTwoComponent
              }
            ]
          }
        ]
       }
     ]
   },
   {
    path: '404',
    component: EnrollhomeComponent,
    children: [
      {
        path: '',
        component: PageNotFoundComponent
      }
    ]
   },
   {
     path: '**',
     redirectTo: '/enroll/404'
   }
];

@NgModule({
    declarations: [
      EnrollLayoutComponent,
      EnrollhomeComponent,
      TwoPageStepOneComponent,
      TwoPageStepTwoComponent,
      OnePageStepOneComponent,
      EnrollHeaderComponent,
    ],
    imports: [
      CommonModule,
      RouterModule.forChild(routes),
      SharedModule,
      FormsModule,
      ReactiveFormsModule
    ],
    exports: [RouterModule]
})
export class EnrollModule {}