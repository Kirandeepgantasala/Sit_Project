import { Component } from '@angular/core';
import { User } from '../../Models/User';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../../Services/user.service';
import { CommonModule } from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule,CommonModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  user: User = { fName : '', email: '', pwd:''};

  constructor(private userService : UserService,private router:Router){};
  
  login(){
    this.userService.login(this.user).subscribe({
      next: ()=>{
        alert('Login Successfull');
       this.router.navigate(['/']);
  
    },
  
      error: ()=>{
        alert("Invalid Password");
      ;
  }
  
  
  
  
  })
  
  }
  signup(){
  this.router.navigate(['/register']);
  }
}
