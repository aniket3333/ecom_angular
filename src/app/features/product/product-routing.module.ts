import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProductListComponent } from './product-list/product-list.component';
import { ProductFormComponent } from './product-form/product-form.component';
import { PermissionGuard } from 'src/app/core/guards/permission.guard';

const routes: Routes = [
  { path: '', component: ProductListComponent, canActivate: [PermissionGuard],
        data: { permission: 'PRODUCT_READ' } },
  { path: 'create', component: ProductFormComponent, canActivate: [PermissionGuard],
      data: { permission: 'PRODUCT_CREATE' } },
  { path: 'edit/:id', component: ProductFormComponent, canActivate: [PermissionGuard],
      data: { permission: 'PRODUCT_UPDATE' } }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProductRoutingModule {}
