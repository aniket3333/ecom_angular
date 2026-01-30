import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { LoginComponent } from './auth/login/login.component';
import { UnauthorizedComponent } from './auth/unauthorized/unauthorized.component';
import { HomeComponent } from './auth/home/home.component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: '',
        component:HomeComponent
      },
      {
        path: 'roles',
        loadChildren: () =>
          import('./features/user-role/user-role.module')
            .then(m => m.UserRoleModule)
      },
      {
        path: 'users',
        loadChildren: () =>
          import('./features/user/user.module')
            .then(m => m.UserModule)
      },
      {
        path: 'permissions',
        loadChildren: () =>
          import('./features/permission/permission.module')
            .then(m => m.PermissionModule)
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
      },
      {
        path: 'payments',
        loadChildren: () =>
          import('./features/payment/payment.module')
            .then(m => m.PaymentModule)
      },
      {
        path: 'tracking',
        loadChildren: () =>
          import('./features/tracking/tracking.module')
            .then(m => m.TrackingModule)
      }
    ]
  },
  {
    path: 'login',
    loadChildren: () =>
      import('./auth/auth.module')
        .then(m => m.AuthModule)
  },
   {
    path: 'unauthorized',
    component:UnauthorizedComponent
  },
  { path: '**', redirectTo: 'login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
