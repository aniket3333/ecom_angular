import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RolePermissionService } from '../role-permission.service';

@Component({
  selector: 'app-role-permission',
  templateUrl: './role-permission.component.html',
  styleUrls: ['./role-permission.component.css']
})
export class RolePermissionComponent {

  roleId!: number;
  permissions: any[] = [];
  selectedPermissions: number[] = [];

  constructor(
    private route: ActivatedRoute,
    private service: RolePermissionService
  ) {}

  ngOnInit(): void {
    this.roleId = Number(this.route.snapshot.paramMap.get('id'));
    this.loadPermissions();
    this.loadAssignedPermissions();
  }

  loadPermissions() {
    this.service.getAllPermissions().subscribe(res => {
      this.permissions = res;
    });
  }

  loadAssignedPermissions() {
    this.service.getPermissionsByRole(this.roleId)
      .subscribe((res: number[]) => {
        this.selectedPermissions = res;
      });
  }

 togglePermission(permissionId: number, event: Event) {
  const checked = (event.target as HTMLInputElement).checked;

  if (checked) {
    this.selectedPermissions.push(permissionId);
  } else {
    this.selectedPermissions = this.selectedPermissions.filter(x => x !== permissionId);
  }
}


  save() {
    const payload = {
      roleId: this.roleId,
      permissionIds: this.selectedPermissions
    };

    this.service.assignPermissions(payload).subscribe(() => {
      alert('Permissions updated successfully');
      
    });
  }
}

