// src/app/app.routes.ts
import { Routes } from '@angular/router';
import { BeansListComponent } from './features/beans/beans-list/beans-list';
import { BeanDetailComponent } from './features/beans/bean-detail/bean-detail';
import { CartComponent } from './features/orders/cart/cart';
import { OrderConfirmationComponent } from './features/orders/order-confirmation/order-confirmation';

export const routes: Routes = [
  { path: '', component: BeansListComponent },
  { path: 'beans/:id', component: BeanDetailComponent },
  { path: 'cart', component: CartComponent },
  { path: 'orders/:id', component: OrderConfirmationComponent },
    { path: '**', redirectTo: '' } // optional catch-all
];
