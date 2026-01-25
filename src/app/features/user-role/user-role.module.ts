import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoleRoutingModule } from './user-role-routing.module';
import { RoleListComponent } from './role-list/role-list.component';
import { RoleFormComponent } from './role-form/role-form.component';
import { ReactiveFormsModule } from '@angular/forms';
import { RolePermissionComponent } from './role-permission/role-permission.component';


@NgModule({
  declarations: [
    RoleListComponent,
    RoleFormComponent,
    RolePermissionComponent
  ],
  imports: [
    CommonModule,
    UserRoleRoutingModule,
    ReactiveFormsModule 
  ]
})
export class UserRoleModule { }
