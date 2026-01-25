import { Component } from '@angular/core';
import { Role } from 'src/app/shared/models/role.model';
import { RoleService } from '../user-role.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-role-list',
  templateUrl: './role-list.component.html',
  styleUrls: ['./role-list.component.css']
})
export class RoleListComponent {

  roles: Role[] = [];
  loading = false;

  constructor(private roleService: RoleService, private router: Router) {}

  ngOnInit(): void {
    debugger
    this.loadRoles();
  }

  loadRoles() {
    this.loading = true;
    this.roleService.getAll().subscribe({
      next: (res) => {
        this.roles = res;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }

  deleteRole(id: number) {
    if (!confirm('Are you sure you want to delete this role?')) return;

    this.roleService.delete(id).subscribe(() => {
      this.loadRoles();
    });
  }

  editRole(id: number) {
    this.router.navigate(['/roles/edit', id]);
  }

  createRole() {
    this.router.navigate(['/roles/create']);
  }
  managePermissions(role: any) {
 this.router.navigate(['/roles', role.id, 'permissions']);
}

}
