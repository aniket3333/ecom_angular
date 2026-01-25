import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { PermissionService } from '../permission.service';

@Component({
  selector: 'app-permission-form',
  templateUrl: './permission-form.component.html',
  styleUrls: ['./permission-form.component.css']
})
export class PermissionFormComponent {

  isEditMode = false;
  permissionId!: number;

  form = this.fb.group({
    code: ['', Validators.required],
    description: ['', Validators.required],
    isActive:[true]
  });

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private permissionService: PermissionService
  ) {}

  ngOnInit() {
    this.permissionId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.permissionId) {
      this.isEditMode = true;
      this.loadPermission();
    }
  }

 loadPermission() {
  this.permissionService.getById(this.permissionId).subscribe(res => {
    this.form.patchValue(res); // isActive auto patch hoil
  });
}

  submit() {
    if (this.form.invalid) return;

    const payload = {
      ...this.form.value,
      code: this.form.value.code?.toUpperCase()
    };

    if (this.isEditMode) {
      this.permissionService.update(this.permissionId, payload)
        .subscribe(() => this.router.navigate(['/permissions']));
    } else {
      this.permissionService.create(payload)
        .subscribe(() => this.router.navigate(['/permissions']));
    }
  }
}
