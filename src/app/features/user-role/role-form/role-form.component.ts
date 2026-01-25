import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { RoleService } from '../user-role.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-role-form',
  templateUrl: './role-form.component.html',
  styleUrls: ['./role-form.component.css']
})
export class RoleFormComponent {


  roleId?: number;

  roleForm = this.fb.group({
    role: ['', Validators.required],
    isActive: [true]
  });

  constructor(
    private fb: FormBuilder,
    private roleService: RoleService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.roleId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.roleId) {
      this.roleService.getById(this.roleId).subscribe(res => {
        this.roleForm.patchValue(res);
      });
    }
  }

  submit() {
    if (this.roleForm.invalid) return;

    if (this.roleId) {
      this.roleService.update(this.roleId, this.roleForm.value)
        .subscribe(() => this.router.navigate(['/roles']));
    } else {
      this.roleService.create(this.roleForm.value)
        .subscribe(() => this.router.navigate(['/roles']));
    }
  }
}
