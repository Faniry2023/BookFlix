import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CategoryModel } from '../../../models/category-model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { CategoryStore } from '../../../store/category.store';

@Component({
  selector: 'app-add-category',
  imports: [ReactiveFormsModule,MatFormFieldModule,MatInputModule,MatButtonModule,MatDialogModule,MatProgressSpinner],
  templateUrl: './add-category.html',
  styleUrl: './add-category.css',
})
export class AddCategory {
  private fb = inject(FormBuilder);
  dialogRef = inject(MatDialogRef<AddCategory>);
  categoryStore = inject(CategoryStore)
  categoryForm = this.fb.group({
    name: ['', Validators.required],
  });

  async submit() {
    if (this.categoryForm.invalid) return;

    const category: CategoryModel = {
      id:'',
      name: this.categoryForm.value.name!,
    };
    await this.categoryStore.addUpdateCategory(category, false);
    if(!this.categoryStore.isError())
      this.dialogRef.close(category);
  }
}
