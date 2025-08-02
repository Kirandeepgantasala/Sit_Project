import { Component, ViewChild } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { SignupComponent } from './Components/signup/signup.component';
import { LoginComponent } from './Components/login/login.component';
import { AboutUsComponent } from './Components/about-us/about-us.component';

import { ContactUsComponent } from './Components/contact-us/contact-us.component';
import { ServiceappComponent } from './Components/serviceapp/serviceapp.component';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet,SignupComponent,LoginComponent,AboutUsComponent,RouterLink,ContactUsComponent,ServiceappComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'SIT_FrontendApp';
  @ViewChild(AboutUsComponent) aboutUsComponent: AboutUsComponent | undefined;
}
