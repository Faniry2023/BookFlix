import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { PushBookHelper } from '../../../helper/push-book-helper';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Inject } from '@angular/core';
import { CategoryModel } from '../../../models/category-model';
import { MatSelectModule } from '@angular/material/select';
import { MatOptionModule } from '@angular/material/core';
import { AuthorStore } from '../../../store/author.store';
import { CategoryStore } from '../../../store/category.store';
import { TypeStore } from '../../../store/type.store';
import { TypeModel } from '../../../models/type-model';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { BookStore } from '../../../store/book.store';
import { BookModel } from '../../../models/book-model';
import { BookAndImageHelper } from '../../../helper/book-and-image-helper';

@Component({
  selector: 'app-add-update-book',
  imports: [ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatIconModule, MatButtonModule, MatSelectModule, MatOptionModule,MatProgressSpinnerModule],
  templateUrl: './add-update-book.html',
  styleUrl: './add-update-book.css',
})
export class AddUpdateBook implements OnInit{
  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<AddUpdateBook>);
  authorStore = inject(AuthorStore);
  categoryStore = inject(CategoryStore);
  typeStore = inject(TypeStore);
  // ---- Fichiers & aperçus, gérés en signals ----
  imageFile = signal<File | null>(null);
  pdfFile = signal<File | null>(null);
  imagePreviewUrl = signal<string | null>(null);
  pdfName = signal<string>('');
  types = signal<TypeModel[] | []>([]);
  bookStore = inject(BookStore);
  bookModel = signal<BookAndImageHelper | null>(null);
  updateBook = signal(false);
  bookForm! : FormGroup;
  levelValue = signal<number[]>([1,2,3,4])
  constructor(@Inject(MAT_DIALOG_DATA) public data: any) {

  }
  async ngOnInit() {
    if(this.data.isUpdate){
      this.updateBook.set(true);
      this.bookModel.set(this.data.newData);
      
        this.bookForm = this.fb.group({
        id_author: [this.bookModel()?.book.id_author, Validators.required],
        id_category: [this.bookModel()?.book.id_category, Validators.required],
        id_type: [this.bookModel()?.book.id_type,Validators.required],
        title: [this.bookModel()?.book.title, Validators.required],
        level:[0,Validators.required],
        description: [this.bookModel()?.book.description, Validators.required],
      });
      this.onCategoryChange(this.bookModel()?.book.id_category!);
      
    }else{
      this.bookForm = this.fb.group({
        id_author: ['', Validators.required],
        id_category: ['', Validators.required],
        id_type: ['', Validators.required],
        title: ['', Validators.required],
        level:[0,Validators.required],
        description: ['', Validators.required],
      });
    }
    await this.authorStore.getAll();
    await this.categoryStore.getAll();
    await this.typeStore.getAll();

    
  }
  onCategoryChange(idCategory: string) {
  this.typeStore.getByCategory(idCategory);
  // reset le champ "type" sélectionné, car l'ancien choix ne correspond plus forcément
  this.bookForm.get('id_type')?.setValue('');
}

  // Le formulaire ne gère que les champs texte.
  // Les fichiers sont validés séparément via les signals (voir canSubmit()).


  selectImage(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    const allowed = ['image/png', 'image/jpeg', 'image/webp'];
    if (!allowed.includes(file.type)) {
      alert('Le fichier doit être une image PNG, JPG ou WEBP');
      input.value = '';
      return;
    }

    // libère l'ancien aperçu s'il existait, évite les fuites mémoire
    const previous = this.imagePreviewUrl();
    if (previous) URL.revokeObjectURL(previous);

    this.imageFile.set(file);
    this.imagePreviewUrl.set(URL.createObjectURL(file));
  }

  selectPdf(event: Event) {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      alert('Le fichier doit être un PDF');
      input.value = '';
      return;
    }

    this.pdfFile.set(file);
    this.pdfName.set(file.name);
  }

  removeImage() {
    const previous = this.imagePreviewUrl();
    if (previous) URL.revokeObjectURL(previous);
    this.imageFile.set(null);
    this.imagePreviewUrl.set(null);
  }

  removePdf() {
    this.pdfFile.set(null);
    this.pdfName.set('');
  }

  // Le bouton "Ajouter" dépend du form ET des deux fichiers
  canSubmit(): boolean {
    return this.bookForm.valid && !!this.imageFile() && !!this.pdfFile();
  }

  async submit() {
    if (!this.canSubmit()) return;

    const book: PushBookHelper = {
      id: '',
      id_author: this.bookForm.value.id_author!,
      id_category: this.bookForm.value.id_category!,
      id_type: this.bookForm.value.id_type!,
      level: this.bookForm.value.level,
      title: this.bookForm.value.title!,
      description: this.bookForm.value.description!,
      image: this.imageFile()!,
      book: this.pdfFile()!,
    };

    await this.bookStore.addUpdateBook(book, false);
    if(!this.bookStore.isError())
      this.dialogRef.close();

    
  }
  close(){
    this.dialogRef.close();
  }
}