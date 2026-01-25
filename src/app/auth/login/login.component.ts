import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {


  loading = false;
  error = '';
  submitted = false;
  showPassword = false;

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['Angular#2025', Validators.required],
    rememberMe: [false]
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {}

 

submit() {
  this.submitted = true;

  if (this.loginForm.invalid) return;

  this.loading = true;
  this.error = '';

  const payload = this.loginForm.value;
  console.log(payload);

  this.authService.login(payload).subscribe({
    next: (res) => {
      this.authService.saveSession(res, payload.rememberMe!);
      this.router.navigate(['/']);
      this.loading = false;
    },
    error: (err) => {
      this.error = err.error || 'Invalid email or password';
      this.loading = false;
    }
  });
}

get email() {
  return this.loginForm.get('email')!;
}

get password() {
  return this.loginForm.get('password')!;
}

togglePassword() {
  this.showPassword = !this.showPassword;
}
}
