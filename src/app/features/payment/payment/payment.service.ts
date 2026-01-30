import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PaymentService {
  private apiUrl = `${environment.apiUrl}/payment`;

  constructor(private http: HttpClient) {}

  processPayment(payload: any) {
    return this.http.post(`${this.apiUrl}`, payload);
  }

  getPaymentStatus(orderId: number) {
    return this.http.get(`${this.apiUrl}/status/${orderId}`);
  }
}
