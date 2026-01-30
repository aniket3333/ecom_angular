import { Component, OnInit } from '@angular/core';
import { OrdersService } from '../order.service';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.css']
})
export class OrderComponent implements OnInit {
  orders: any[] = [];
  userId = 1;

  constructor(private ordersService: OrdersService) {}

  ngOnInit(): void {
    this.ordersService.getOrders(this.userId)
      .subscribe(res => this.orders = res as any[]);
  }
}
