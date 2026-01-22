import { Component } from '@angular/core';
import { Category } from 'src/app/shared/models/category.model';
import { CategoryService } from '../category.service';

@Component({
  selector: 'app-category-list',
  templateUrl: './category-list.component.html',
  styleUrls: ['./category-list.component.css']
})
export class CategoryListComponent {
  categories: Category[] = [];

  constructor(private categoryService: CategoryService) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories() {
    this.categoryService.getAll().subscribe(res => {
      this.categories = res;
    });
  }

  deleteCategory(id: number) {
    if (!confirm('Are you sure?')) return;

    this.categoryService.delete(id).subscribe(() => {
      this.loadCategories();
    });
  }
}
