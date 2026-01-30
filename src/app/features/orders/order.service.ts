import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class OrdersService {
  private apiUrl = `${environment.apiUrl}/orders`;

  constructor(private http: HttpClient) {}

  getOrders(userId: number) {
    return this.http.get(`${this.apiUrl}`);
  }

  createOrder(payload: any) {
    return this.http.post(`${this.apiUrl}`, payload);
  }

  getOrderById(orderId: number) {
    return this.http.get(`${this.apiUrl}/${orderId}`);
  }
}
