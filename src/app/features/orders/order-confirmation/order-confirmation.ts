import { Component, DestroyRef } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule, DatePipe } from '@angular/common';
import { OrdersApiService } from '../../../core/api/orders-api';
import { Observable, of } from 'rxjs';
import { map, distinctUntilChanged, switchMap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-confirmation',
  templateUrl: './order-confirmation.html',
  styleUrls: ['./order-confirmation.scss'],

  standalone: true,
  imports: [CommonModule, DatePipe],
})
export class OrderConfirmationComponent {
  order$: Observable<any | null>;

  constructor(
    private route: ActivatedRoute,
    private ordersService: OrdersApiService,private router: Router
  ) {
    this.order$ = this.route.paramMap.pipe(
      map(pm => Number(pm.get('id'))),
      distinctUntilChanged(),
      switchMap(id =>
        this.ordersService.getOrder(id).pipe(
          catchError(() => of(null))
        )
      )
    );
  }
  goHome(): void {
    this.router.navigateByUrl('/');
  }
}
