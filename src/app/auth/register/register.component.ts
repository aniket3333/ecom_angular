import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { debounce } from 'rxjs';
import { AuthService } from 'src/app/core/services/auth.service';
import { RoleService } from 'src/app/features/user-role/user-role.service';
import { Role } from 'src/app/shared/models/role.model';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent  implements OnInit{

  submitted = false;
  loading = false;
  error = '';
  showPassword = false;

    roles: any[] = [];
  userId?: number;

  registerForm = this.fb.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    password: ['', Validators.required],
    roleId: [null, Validators.required],
    isActive: [true]
  });

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private roleService:RoleService,
    private router: Router
  ) {}
ngOnInit(): void {
    this.loadRoles();
  }

 loadRoles() {
  this.roleService.getRoleDropdown().subscribe((res: any[]) => {
    // res is array of roles from API
    this.roles = res;
  });
}

  submit() {
    this.submitted = true;
    if (this.registerForm.invalid) return;

    this.loading = true;

    const payload = this.registerForm.value;

    this.authService.register(payload).subscribe({
      next: () => {
        this.router.navigate(['/login']);
        this.loading = false;
      },
      error: (err) => {
        this.error = err.error || 'Registration failed';
        this.loading = false;
      }
    });
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  get name() {
    return this.registerForm.get('name')!;
  }

  get email() {
    return this.registerForm.get('email')!;
  }

  get password() {
    return this.registerForm.get('password')!;
  }

  get roleId() {
    return this.registerForm.get('roleId')!;
  }
}
