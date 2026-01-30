import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AddToCartPayload } from 'src/app/shared/models/add-to-cart-payload';
import { environment } from 'src/environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private apiUrl = `${environment.apiUrl}/cart`;

  constructor(private http: HttpClient) {}

  getCart(userId: number) {
    return this.http.get(`${this.apiUrl}`);
  }

  addToCart(payload: AddToCartPayload) {
    debugger
    return this.http.post(`${this.apiUrl}`, payload);
  }

  updateQuantity(payload: { userId: number, productId: number, quantity: number }) {
    return this.http.put(`${this.apiUrl}`, payload);
  }

  removeItem(payload: { userId: number, productId: number }) {
    return this.http.request('delete', `${this.apiUrl}`, { body: payload });
  }

  clearCart(userId: number) {
    return this.http.delete(`${this.apiUrl}/${userId}`);
  }
}
