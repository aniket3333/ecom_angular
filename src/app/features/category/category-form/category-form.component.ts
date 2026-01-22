import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { CategoryService } from '../category.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-category-form',
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.css']
})
export class CategoryFormComponent {


  isEditMode = false;
  categoryId!: number;

  form = this.fb.group({
    name: ['', Validators.required],
    description: [''],
    isActive: [true]
  });

  constructor(
    private fb: FormBuilder,
    private service: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.categoryId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.categoryId) {
      this.isEditMode = true;
      this.service.getById(this.categoryId)
        .subscribe(res => this.form.patchValue(res));
    }
  }

  submit() {
    if (this.form.invalid) return;

    if (this.isEditMode) {
      this.service.update(this.categoryId, this.form.value)
        .subscribe(() => this.router.navigate(['/category']));
    } else {
      this.service.create(this.form.value)
        .subscribe(() => this.router.navigate(['/category']));
    }
  }
}
