import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { PaymentService } from './payment.service';

@Component({
  selector: 'app-payment',
  templateUrl: './payment.component.html',
  styleUrls: ['./payment.component.css']
})

export class PaymentComponent implements OnInit {

  orderId!: number;
  success = false;

  payment = {
    orderId: 0,
    amount: 0,
    paymentMethod: 'UPI',
  };

  total!: string | null;

  constructor(
    private route: ActivatedRoute,
    private paymentService: PaymentService
  ) {}

  ngOnInit(): void {
    this.orderId = Number(this.route.snapshot.paramMap.get('id'));
    this.payment.orderId = this.orderId;

    // ideally fetch order total
    this.payment.amount = parseInt(sessionStorage.getItem('total'));
  }

  pay() {
    // this.payment.transactionId = 'TXN-' + Date.now();

    this.paymentService.processPayment(this.payment)
      .subscribe(() => this.success = true);
  }
}
