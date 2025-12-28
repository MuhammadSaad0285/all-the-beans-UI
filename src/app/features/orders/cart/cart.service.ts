// features/orders/cart.service.ts
import { Injectable, Inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { BeanResponse } from '../../../shared/models/bean.model';
import { BehaviorSubject, Observable } from 'rxjs';

export interface CartItem {
  bean: BeanResponse;
  quantity: number;
}

@Injectable({ providedIn: 'root' })
export class CartService {
  private items: CartItem[] = [];
  private localStorageKey = 'allTheBeansCart';
  private cartSubject = new BehaviorSubject<CartItem[]>(this.items);
  private isBrowser: boolean;

  constructor(@Inject(PLATFORM_ID) private platformId: Object) {
    this.isBrowser = isPlatformBrowser(this.platformId);

    if (this.isBrowser) {
      const storedCart = localStorage.getItem(this.localStorageKey);
      if (storedCart) {
        try {
          this.items = JSON.parse(storedCart);
          this.cartSubject.next(this.items); // Emit initial items
        } catch (e) {
          console.error('CartService: Error parsing stored cart', e);
          this.items = [];
        }
      }
    }
  }

  getCart(): Observable<CartItem[]> {
    return this.cartSubject.asObservable();
  }

  addItem(bean: BeanResponse, quantity: number) {
    const existing = this.items.find(i => i.bean.id === bean.id);
    if (existing) {
      existing.quantity += quantity;
    } else {
      this.items.push({ bean, quantity });
    }
    this.saveCart();
    this.cartSubject.next(this.items); // Emit updated items
  }

  updateQuantity(beanId: number, quantity: number) {
    const item = this.items.find(i => i.bean.id === beanId);
    if (item) {
      item.quantity = Math.max(1, quantity);
    }
    this.saveCart();
    this.cartSubject.next(this.items); // Emit updated items
  }

  removeItem(beanId: number) {
    this.items = this.items.filter(i => i.bean.id !== beanId);
    this.saveCart();
    this.cartSubject.next(this.items); // Emit updated items
  }

  clear() {
    this.items = [];
    this.saveCart();
    this.cartSubject.next(this.items); // Emit updated items
  }

  private saveCart() {
    if (this.isBrowser) {
      localStorage.setItem(this.localStorageKey, JSON.stringify(this.items));
    }
  }

  getTotal(): number {
    return this.items.reduce((sum, i) => sum + i.bean.cost * i.quantity, 0);
  }
}
