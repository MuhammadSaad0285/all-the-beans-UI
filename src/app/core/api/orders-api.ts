import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { CreateOrderRequest, OrderResponse } from '../../shared/models/bean.model';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class OrdersApiService {
  private baseUrl = environment.baseUrl;
  constructor(private http: HttpClient) {}

  createOrder(body: { items: { beanId: number; quantity: number }[] }, idempotencyKey: string) {
    const headers = new HttpHeaders({ 'Idempotency-Key': idempotencyKey });

    return this.http.post<any>(`${this.baseUrl}/orders`, body, { headers });
  }

  getOrder(id: number) {
    return this.http.get<OrderResponse>(`${this.baseUrl}/orders/${id}`);
  }
  
  
}
