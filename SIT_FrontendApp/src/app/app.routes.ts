import { Routes } from '@angular/router';
import { LoginComponent } from './Components/login/login.component';
import { SignupComponent } from './Components/signup/signup.component';
import { ForgotPasswordComponent } from './Components/forgot-password/forgot-password.component';
import { ResetPasswordComponent } from './Components/reset-password/reset-password.component';
import { AboutUsComponent } from './Components/about-us/about-us.component';
import { HomePageComponent } from './Components/home-page/home-page.component';
import { ContactUsComponent } from './Components/contact-us/contact-us.component';
import { ServiceappComponent } from './Components/serviceapp/serviceapp.component';


export const routes: Routes = [
    {path: '', redirectTo: 'home', pathMatch: 'full' },
    {path: 'register', component : SignupComponent},
    {path: 'login', component : LoginComponent},
    {path:'forgot-password', component: ForgotPasswordComponent},
    {path:'reset-password', component: ResetPasswordComponent},
    {path:'home', component:HomePageComponent},
    {path:'about-us', component:AboutUsComponent },
    {path:'contact-us', component:ContactUsComponent },
    {path:'services', component:ServiceappComponent}
   
   
];
