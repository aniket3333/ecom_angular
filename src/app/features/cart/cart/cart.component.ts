import { Component, OnInit } from '@angular/core';
import { CartService } from '../cart.service';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css']
})

export class CartComponent implements OnInit {

  cart: any;
  userId = 1; // get from JWT later

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.loadCart();
  }

  loadCart() {
    this.cartService.getCart(this.userId).subscribe(res => {
      this.cart = res;
    });
  }

  changeQty(productId: number, qty: string) {
  this.cartService.updateQuantity({
    userId: this.userId,
    productId,
    quantity: +qty
  }).subscribe(() => this.loadCart());
}


  remove(productId: number) {
    this.cartService.removeItem({
      userId: this.userId,
      productId
    }).subscribe(() => this.loadCart());
  }

  clear() {
    this.cartService.clearCart(this.userId)
      .subscribe(() => this.cart = null);
  }

  getGrandTotal(): number {
   let  result =  this.cart.items.reduce(
      (sum: number, i: any) => sum + (i.price * i.quantity), 0
    );
    sessionStorage.setItem('total',result);
    return result;
  }
}
