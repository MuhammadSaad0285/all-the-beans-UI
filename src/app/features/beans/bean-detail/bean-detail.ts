// features/beans/bean-detail/bean-detail.component.ts
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { BeansApiService } from '../../../core/api/beans-api';
import { CartService } from '../../orders/cart/cart.service';
import { BeanResponse } from '../../../shared/models/bean.model';
import { FormsModule } from '@angular/forms';
import { CommonModule, CurrencyPipe } from '@angular/common';

@Component({
  selector: 'app-bean-detail',
  templateUrl: 'bean-detail.html',
  standalone: true,
  imports: [FormsModule, CommonModule, CurrencyPipe]
})
export class BeanDetailComponent implements OnInit {
  bean?: BeanResponse;
  quantity = 1;

  constructor(
    private route: ActivatedRoute,
    private beansService: BeansApiService,
    private cartService: CartService
  ) {}

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.beansService.getBean(id).subscribe({
      next: b => this.bean = b,
      error: err => {
        console.error('Error fetching bean details:', err);
        // Handle 404: bean not found state
      }
    });
  }

  addToCart() {
    if (this.bean && this.quantity > 0) {
      this.cartService.addItem(this.bean, this.quantity);
    }
  }
}
