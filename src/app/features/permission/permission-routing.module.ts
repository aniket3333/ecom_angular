import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { PermissionListComponent } from './permission-list/permission-list.component';
import { PermissionFormComponent } from './permission-form/permission-form.component';
import { PermissionGuard } from 'src/app/core/guards/permission.guard';

const routes: Routes = [
  { path: '', component: PermissionListComponent,canActivate: [PermissionGuard],
          data: { permission: 'PERMISSION_READ' } },
  { path: 'create', component: PermissionFormComponent,canActivate: [PermissionGuard],
        data: { permission: 'PERMISSION_CREATE' } },
  { path: 'edit/:id', component: PermissionFormComponent,canActivate: [PermissionGuard],
        data: { permission: 'PERMISSION_UPDATE' } }
];


@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class PermissionRoutingModule { }
