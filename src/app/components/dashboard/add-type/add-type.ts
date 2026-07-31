import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { CategoryModel } from '../../../models/category-model';
import { TypeModel } from '../../../models/type-model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { CategoryStore } from '../../../store/category.store';
import { TypeStore } from '../../../store/type.store';
import { MatProgressSpinner } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-add-type',
  imports: [ReactiveFormsModule,MatFormFieldModule,MatInputModule,MatSelectModule,MatButtonModule,MatDialogModule,MatProgressSpinner],
  templateUrl: './add-type.html',
  styleUrl: './add-type.css',
})
export class AddType implements OnInit{

  private fb = inject(FormBuilder);
  dialogRef = inject(MatDialogRef<AddType>);
  categoryStore = inject(CategoryStore);
  typeStore = inject(TypeStore);
  // Exemples en attendant l'appel réel au backend (à remplacer par un service GET categories)
  categories = signal<CategoryModel[]>([
    { id: '1', name: 'Éducation' },
    { id: '2', name: 'Roman' },
    { id: '3', name: 'Science-fiction' },
    { id: '4', name: 'Histoire' },
  ]);
  async ngOnInit() {
    await this.categoryStore.getAll();
  }
  typeForm = this.fb.group({
    id_category: ['', Validators.required],
    name: ['', Validators.required],
  });

  async submit() {
    if (this.typeForm.invalid) return;

    const type: TypeModel = {
      id:'',
      id_category: this.typeForm.value.id_category!,
      name: this.typeForm.value.name!,
    };

    await this.typeStore.addUpdate(type,false);
    if(!this.typeStore.isError())
      this.dialogRef.close(type);
  }
}
