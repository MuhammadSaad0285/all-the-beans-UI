import { Injectable } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { CartViewComponent } from './cart-view/cart-view';

@Injectable({
  providedIn: 'root'
})
export class CartDialogService {

  constructor(private dialog: MatDialog) { }

  openCartDialog(): void {
    this.dialog.open(CartViewComponent, {
      width: '800px',
      maxWidth: '90vw',
      panelClass: 'cart-dialog-panel',
      backdropClass: 'cart-dialog-backdrop'
    });
  }
}

