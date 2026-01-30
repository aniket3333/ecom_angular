import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TrackingService } from '../tracking.service';

@Component({
  selector: 'app-tracking',
  templateUrl: './tracking.component.html',
  styleUrls: ['./tracking.component.css']
})
export class TrackingComponent implements OnInit {

  orderId!: number;
  tracking!: any;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private orderService: TrackingService
  ) {}

  ngOnInit(): void {
    this.orderId = Number(this.route.snapshot.paramMap.get('orderId'));
    this.loadTracking();
  }

  loadTracking() {
    this.orderService.trackOrder(this.orderId).subscribe({
      next: res => {
        this.tracking = res;
        this.loading = false;
      },
      error: () => this.loading = false
    });
  }
}
