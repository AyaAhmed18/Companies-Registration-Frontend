import { Routes } from '@angular/router';
import { SignUPComponent } from './Component/sign-up/sign-up.component';
import { OTPvalidatorComponent } from './Component/otpvalidator/otpvalidator.component';
import { SetPasswordComponent } from './Component/set-password/set-password.component';
import { LoginComponent } from './Component/login/login.component';
import { DashboardComponent } from './Component/dashboard/dashboard.component';

export const routes: Routes = [

    { path: 'sign-up', component: SignUPComponent },
  { path: 'validate-otp', component: OTPvalidatorComponent },
  { path: 'set-password', component: SetPasswordComponent },
  { path: 'login', component: LoginComponent },
  { path: 'dashboard', component: DashboardComponent },
  { path: '**', redirectTo: 'sign-up' }
];
