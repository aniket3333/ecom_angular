import { Component } from '@angular/core';
import { Permission } from 'src/app/shared/models/permission.model';
import { PermissionService } from '../permission.service';

@Component({
  selector: 'app-permission-list',
  templateUrl: './permission-list.component.html',
  styleUrls: ['./permission-list.component.css']
})
export class PermissionListComponent {

  permissions: Permission[] = [];

  constructor(private permissionService: PermissionService) {}

  ngOnInit() {
    this.loadPermissions();
  }

  loadPermissions() {
    this.permissionService.getAll().subscribe(res => {
      this.permissions = res;
    });
  }

  delete(id: number) {
    if (!confirm('Delete permission?')) return;

    this.permissionService.delete(id).subscribe(() => {
      debugger
      this.loadPermissions();
    });
  }
}

