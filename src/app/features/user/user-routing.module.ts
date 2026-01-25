import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { UserListComponent } from './user-list/user-list.component';
import { UserFormComponent } from './user-form/user-form.component';
import { AuthGuard } from 'src/app/core/guards/auth.guard';
import { PermissionGuard } from 'src/app/core/guards/permission.guard';
const routes: Routes = [
  {
    path: '',
    component: UserListComponent,
    canActivate: [PermissionGuard],
    data: { permission: 'USER_READ' }
  },

  {
    path: 'create', component: UserFormComponent, canActivate: [PermissionGuard],
    data: { permission: 'USER_CREATE' }
  },
  {
    path: 'edit/:id', component: UserFormComponent, canActivate: [PermissionGuard],
    data: { permission: 'USER_UPDATE' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class UserRoutingModule { }
