import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoleListComponent } from './role-list/role-list.component';
import { RoleFormComponent } from './role-form/role-form.component';
import { RolePermissionComponent } from './role-permission/role-permission.component';
import { PermissionGuard } from 'src/app/core/guards/permission.guard';

const routes: Routes = [
  {
  path: '',
  component: RoleListComponent,
   canActivate: [PermissionGuard],
      data: { permission: 'ROLE_READ' }
},
{
  path: 'create',
  component: RoleFormComponent,
   canActivate: [PermissionGuard],
      data: { permission: 'ROLE_CREATE' }
},
{
  path: 'edit/:id',
  component: RoleFormComponent,
   canActivate: [PermissionGuard],
      data: { permission: 'ROLE_UPDATE' }
},
  {
    path: ':id/permissions',
    component: RolePermissionComponent,
     canActivate: [PermissionGuard],
      data: { permission: 'ROLE_READ' }
  }


];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoleRoutingModule { }
