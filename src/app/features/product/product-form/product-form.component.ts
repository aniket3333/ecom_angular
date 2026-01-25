import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { Category } from 'src/app/shared/models/category.model';
import { ProductService } from '../product.service';
import { CategoryService } from '../../category/category.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  styleUrls: ['./product-form.component.css']
})
export class ProductFormComponent {

  isEditMode = false;
  productId!: number;
  categories: Category[] = [];

  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    sku: [''],
    imageUrl: [''],
    price: [0, Validators.required],
    discountPrice: [0, Validators.required],
    stockQuantity: [0, Validators.required],
    categoryId: [null, Validators.required],
    isActive: [true]
  });

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadCategories();

    this.productId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.productId) {
      this.isEditMode = true;
      this.productService.getById(this.productId)
        .subscribe((res:any) => this.form.patchValue(res));
    }
  }

  loadCategories() {
    this.categoryService.getCategoryDropdown().subscribe(res => {
      this.categories = res;
    });
  }

  submit() {
    if (this.form.invalid) return;

    if (this.isEditMode) {
      this.productService.update(this.productId, this.form.value)
        .subscribe(() => this.router.navigate(['/products']));
    } else {
      this.productService.create(this.form.value)
        .subscribe(() => this.router.navigate(['/products']));
    }
  }
}
