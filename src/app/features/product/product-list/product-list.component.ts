import { Component } from '@angular/core';
import { Product } from 'src/app/shared/models/product.model';
import { ProductService } from '../product.service';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent {

  products: Product[] = [];

  constructor(private service: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts() {
    this.service.getAll().subscribe(res => {
      this.products = res;
    });
  }

  deleteProduct(id: number) {
    if (!confirm('Are you sure?')) return;

    this.service.delete(id).subscribe(() => {
      this.loadProducts();
    });
  }
}
