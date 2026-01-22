import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'users',
        loadChildren: () =>
          import('./features/user/user.module')
            .then(m => m.UserModule)
      },
      {
        path: 'category',
        loadChildren: () =>
          import('./features/category/category.module')
            .then(m => m.CategoryModule)
      },
      {
        path: 'products',
        loadChildren: () =>
          import('./features/product/product.module')
            .then(m => m.ProductModule)
      },
      {
        path: 'cart',
        loadChildren: () =>
          import('./features/cart/cart.module')
            .then(m => m.CartModule)
      },
      {
        path: 'orders',
        loadChildren: () =>
          import('./features/orders/orders.module')
            .then(m => m.OrdersModule)
      }
    ]
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./auth/auth.module')
        .then(m => m.AuthModule)
  },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
