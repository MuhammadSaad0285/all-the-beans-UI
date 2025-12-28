import { Component, OnInit } from '@angular/core';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService, CartItem } from '../cart/cart.service';
import { OrdersApiService } from '../../../core/api/orders-api';
import { Uuid } from '../../../core/utils/uuid';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { take } from 'rxjs';

@Component({
  selector: 'app-cart-view',
  standalone: true,
  imports: [CommonModule, FormsModule, CurrencyPipe],
  templateUrl: './cart-view.html',
  styleUrls: ['./cart-view.scss']
})
export class CartViewComponent implements OnInit {
  cartItems: CartItem[] = [];
  total = 0;

  constructor(
    private cartService: CartService,
    private ordersService: OrdersApiService,
    private uuidService: Uuid,
    private dialogRef: MatDialogRef<CartViewComponent>,
    private router: Router
  ) { }

  ngOnInit(): void {
    this.cartService.getCart().subscribe(items => {
      this.cartItems = items;
      this.updateTotal();
    });
  }

  updateQuantity(item: CartItem, event: Event): void {
    const target = event.target as HTMLInputElement;
    const quantity = Number(target.value);
    if (quantity > 0) {
      this.cartService.updateQuantity(item.bean.id, quantity);
    } else {
      this.removeItem(item.bean.id);
    }
  }

  removeItem(beanId: number): void {
    this.cartService.removeItem(beanId);
  }

  clearCart(): void {
    this.cartService.clear();
  }

  updateTotal(): void {
    this.total = this.cartService.getTotal();
  }

  placeOrder(): void {
    const createOrderRequest = {
      items: this.cartItems.map(item => ({
        beanId: item.bean.id,
        quantity: item.quantity
      }))
    };
  
    const idempotencyKey = this.uuidService.generate();
  
    this.ordersService.createOrder(createOrderRequest, idempotencyKey).subscribe({
      next: (orderResponse) => {
        this.dialogRef.afterClosed().pipe(take(1)).subscribe(() => {
          this.cartService.clear();
        });
      
        this.dialogRef.close();
        this.router.navigate(['/orders', orderResponse.id]);
      },
      error: (err) => console.error('Error placing order', err)
    });
  }
  get cartCurrency(): string {
    return this.cartItems[0]?.bean?.currency ?? 'GBP';
  }  

  closeDialog(): void {
    this.dialogRef.close();
  }
}

