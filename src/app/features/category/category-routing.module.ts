import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { CategoryListComponent } from './category-list/category-list.component';
import { CategoryFormComponent } from './category-form/category-form.component';
import { PermissionGuard } from 'src/app/core/guards/permission.guard';

const routes: Routes = [
  { path: '', component: CategoryListComponent,canActivate: [PermissionGuard],
          data: { permission: 'CATEGORY_READ' }},
  { path: 'create', component: CategoryFormComponent,canActivate: [PermissionGuard],
          data: { permission: 'CATEGORY_CREATE' } },
  { path: 'edit/:id', component: CategoryFormComponent ,canActivate: [PermissionGuard],
          data: { permission: 'CATEGORY_UPDATE' }}
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CategoryRoutingModule {}
