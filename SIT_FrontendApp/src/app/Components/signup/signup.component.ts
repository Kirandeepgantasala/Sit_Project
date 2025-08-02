import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../../Models/User';
import { UserService } from '../../Services/user.service';
import { CommonModule } from '@angular/common';
import {FormsModule} from '@angular/forms';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [FormsModule,CommonModule],
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  user: User = {fName : '', email: '', pwd:''};
  
  constructor(private userService : UserService,private router:Router){};

  register(){
    this.userService.register(this.user).subscribe({
      next: ()=>{
        alert('Signup Successfull');
        this.router.navigate(['/login']);

      },

      error: ()=>{
        alert("Email Already Exists");
      }
    });
  }

}

