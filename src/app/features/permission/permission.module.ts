import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PermissionRoutingModule } from './permission-routing.module';
import { PermissionListComponent } from './permission-list/permission-list.component';
import { PermissionFormComponent } from './permission-form/permission-form.component';
import { ReactiveFormsModule } from '@angular/forms';


@NgModule({
  declarations: [
    PermissionListComponent,
    PermissionFormComponent
  ],
  imports: [
    CommonModule,
    PermissionRoutingModule,
    ReactiveFormsModule
  ]
})
export class PermissionModule { }
