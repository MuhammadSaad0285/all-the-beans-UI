import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';
import { map, distinctUntilChanged, shareReplay } from 'rxjs/operators';
import { CartService } from '../../../features/orders/cart/cart.service';
import { CartDialogService } from '../../../features/orders/cart-dialog.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule, RouterLink, RouterLinkActive],
  templateUrl: './header.html',
  styleUrls: ['./header.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeaderComponent {
  readonly cartItemCount$: Observable<number>;

  constructor(
    private cartService: CartService,
    private cartDialogService: CartDialogService
  ) {
    this.cartItemCount$ = this.cartService.getCart().pipe(
      map(items => items.reduce((sum, item) => sum + item.quantity, 0)),
      distinctUntilChanged(),
      shareReplay({ bufferSize: 1, refCount: true })
    );
  }

  openCart(): void {
    this.cartDialogService.openCartDialog();
  }
}
