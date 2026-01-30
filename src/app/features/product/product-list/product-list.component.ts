import { Component, OnInit } from '@angular/core';
import { Product } from 'src/app/shared/models/product.model';
import { ProductService } from '../product.service';
import { CartService } from '../../cart/cart.service';
import { AddToCartPayload } from 'src/app/shared/models/add-to-cart-payload';

@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})

export class ProductListComponent implements OnInit {

  products: Product[] = [];
  isLoading = false;

  constructor(
    private productService: ProductService,
    private cartService: CartService
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  // 🔹 Load products
  loadProducts(): void {
    this.isLoading = true;

    this.productService.getAll().subscribe({
      next: (res) => {
        this.products = res;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error loading products', err);
        this.isLoading = false;
      }
    });
  }

  // 🔹 Add to cart
  addToCart(product: Product): void {
    const payload: AddToCartPayload = {
      productId: product.id,
      productName: product.name,
      price:product.price,
      quantity: 1
    };

    this.cartService.addToCart(payload).subscribe({
      next: () => {
        alert(`${product.name} added to cart`);
      },
      error: (err) => {
        console.error('Add to cart failed', err);
        alert('Failed to add product');
      }
    });
  }

  // 🔹 Delete product (Admin)
  deleteProduct(id: number): void {
    if (!confirm('Are you sure you want to delete this product?')) return;

    this.productService.delete(id).subscribe({
      next: () => {
        this.products = this.products.filter(p => p.id !== id);
      },
      error: (err) => {
        console.error('Delete failed', err);
      }
    });
  }
}
