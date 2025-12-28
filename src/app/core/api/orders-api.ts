// core/api/orders-api.service.ts
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CreateOrderRequest, OrderResponse } from '../../shared/models/bean.model';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class OrdersApiService {
  private baseUrl = environment.baseUrl;
  constructor(private http: HttpClient) {}

  // Create an order with an optional idempotency key header
  createOrder(body: { items: { beanId: number; quantity: number }[] }, idempotencyKey: string) {
    const headers = new HttpHeaders({ 'Idempotency-Key': idempotencyKey });

    return this.http.post<any>(`${this.baseUrl}/orders`, body, { headers });
  }

  // Fetch order by ID (for confirmation page)
  getOrder(id: number) {
    return this.http.get<OrderResponse>(`${this.baseUrl}/orders/${id}`);
  }
  
  
}
