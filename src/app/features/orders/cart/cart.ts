// features/orders/cart/cart.component.ts
import { Component, OnInit, DestroyRef } from '@angular/core';
import { CartService, CartItem } from './cart.service';
import { OrdersApiService } from '../../../core/api/orders-api';
import { v4 as uuidv4 } from 'uuid';
import { Router } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

@Component({
  selector: 'app-cart',
  templateUrl: 'cart.html',
  standalone: true,
  imports: [CommonModule, CurrencyPipe],
})
export class CartComponent implements OnInit {
  items: CartItem[] = [];
  submitting = false;

  constructor(
    private cartService: CartService,
    private ordersService: OrdersApiService,
    private router: Router,
    private destroyRef: DestroyRef
  ) {}

  ngOnInit() {
    this.cartService
      .getCart()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((items) => {
        this.items = items;
      });
  }

  remove(beanId: number) {
    this.cartService.removeItem(beanId);
  }

  update(beanId: number, qty: number) {
    this.cartService.updateQuantity(beanId, qty);
  }

  emptyCart() {
    this.cartService.clear();
  }

  get total() {
    return this.cartService.getTotal();
  }

  checkout() {
    if (this.items.length === 0 || this.submitting) return;

    this.submitting = true;

    // ✅ Backend expects { items: [...] }
    const request = {
      items: this.items.map((i) => ({ beanId: i.bean.id, quantity: i.quantity })),
    };

    const idempotencyKey = uuidv4(); // header value

    this.ordersService.createOrder(request, idempotencyKey).subscribe({
      next: (order) => {
        this.cartService.clear();
        this.router.navigate(['/orders', order.id]);
      },
      error: (err) => {
        this.submitting = false;
        console.error('Checkout failed', err);
      },
    });
  }
}
