import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class TrackingService {
  private baseUrl = 'https://localhost:7000/api/orders';

  constructor(private http: HttpClient) {}

  trackOrder(orderId: number): Observable<any> {
    return this.http.get(`${this.baseUrl}/${orderId}/track`);
  }
}
