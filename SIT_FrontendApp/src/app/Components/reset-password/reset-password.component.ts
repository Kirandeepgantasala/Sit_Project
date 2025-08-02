import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule, AbstractControl, ValidationErrors } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

import { AuthService } from '../../Services/auth.service';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './reset-password.component.html',
  styleUrl: './reset-password.component.css'
})
export class ResetPasswordComponent implements OnInit {

  resetPasswordForm!: FormGroup;
  token: string | null = null;
  message: string = '';
  errorMessage: string = '';
  tokenValid: boolean = false;
  loading: boolean = true;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.resetPasswordForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(8)]],
      confirmPassword: ['', Validators.required]
    }, {
      validator: this.passwordMatchValidator
    });

    this.route.queryParams.subscribe(params => {
      this.token = params['token'];
      if (this.token) {
        this.validateToken();
      } else {
        this.errorMessage = 'No reset token found in URL. Please use the link from your email.';
        this.loading = false;
      }
    });
  }

  passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password');
    const confirmPassword = control.get('confirmPassword');

    if (!password || !confirmPassword) {
      return null;
    }

    if (password.value !== confirmPassword.value) {
      confirmPassword.setErrors({ matchPasswords: true });
      return { passwordsMismatch: true };
    } else {
      if (confirmPassword.hasError('matchPasswords')) {
        confirmPassword.setErrors(null);
      }
      return null;
    }
  }

  validateToken(): void {
    if (!this.token) {
      this.errorMessage = 'Token is missing.';
      this.loading = false;
      return;
    }

    this.authService.validateResetToken(this.token).subscribe({
      next: () => {
        this.tokenValid = true;
        this.loading = false;
        this.message = 'Token validated. Please enter your new password.';
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Invalid or expired token.';
        this.tokenValid = false;
        this.loading = false;
        console.error('Token validation error:', error);
      }
    });
  }

  onSubmit(): void {
    this.message = '';
    this.errorMessage = '';

    if (this.resetPasswordForm.invalid) {
      this.resetPasswordForm.markAllAsTouched();
      this.errorMessage = 'Please correct the errors in the form.';
      return;
    }

    if (!this.token) {
      this.errorMessage = 'No token found for password reset.';
      return;
    }

    const newPassword = this.resetPasswordForm.value.password;
    const confirmPassword = this.resetPasswordForm.value.confirmPassword;

    this.authService.resetPassword(this.token, newPassword, confirmPassword).subscribe({
      next: (response: any) => {
        this.message = response.message || 'Your password has been reset successfully. You can now log in.';
        setTimeout(() => {
          this.router.navigate(['/login']);
        }, 3000);
      },
      error: (error) => {
        this.errorMessage = error.error?.message || 'Error resetting password.';
        console.error('Password reset error:', error);
      }
    });
  }
}