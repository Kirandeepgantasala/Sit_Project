import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../Services/auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [CommonModule,ReactiveFormsModule],
  templateUrl: './forgot-password.component.html',
  styleUrl: './forgot-password.component.css'
})
export class ForgotPasswordComponent implements OnInit{

  forgotPasswordForm!:FormGroup;

  message:string='';
  errorMessage:string='';

  constructor(
    private fb:FormBuilder,
    private authService: AuthService
  ) {}
  

  ngOnInit(): void {
      this.forgotPasswordForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]]
      });
    
  }

  onSubmit():void{
    this.message = '';
    this.errorMessage = '';

    if(this.forgotPasswordForm.invalid){
      return;
    }

    const email = this.forgotPasswordForm.value.email;

    this.authService.requestPasswordReset(email).subscribe({
      next: (response)=>{
        this.message = response.message || "If any account exists, a password reset link has been sent.";
      },
      error: (error) =>{
        this.errorMessage = error.error?.Error || 'Error sending password reset email, please try again.';
        console.error('Forgot password error:', error);
      }

    });

  }

}
