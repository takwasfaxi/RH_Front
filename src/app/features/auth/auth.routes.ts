import { Routes } from '@angular/router';

import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout';
import { LoginComponent } from './components/LoginComponent/login.component';
import { Verify2faComponent } from './components/Verify2faComponent/verify2fa.component';
import { RegisterComponent } from './components/RegisterComponent/register.component';
import { ForgotPasswordComponent } from './components/ForgotpasswordComponent/forgot-password.component';
import { ResetPasswordComponent } from './components/ResetpasswordComponent/resetpassword.component';

export const authRoutes: Routes = [
  {
    path: '',
    component: AuthLayoutComponent,
    children: [
      { path: 'login', component: LoginComponent },
      { path: 'verify-2fa', component: Verify2faComponent },
      { path: 'register', component: RegisterComponent },
      { path: 'forgot-password', component: ForgotPasswordComponent },
      { path: 'reset-password', component: ResetPasswordComponent },
      { path: '', redirectTo: 'login', pathMatch: 'full' }
    ]
  }
];