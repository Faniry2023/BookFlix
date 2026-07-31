import { Component, Inject, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { AuthorModel } from '../../../models/author-model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthorStore } from '../../../store/author.store';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { AuthorHelper } from '../../../helper/author-helper';

@Component({
  selector: 'app-add-author',
  imports: [ReactiveFormsModule,MatFormFieldModule,MatInputModule,MatButtonModule,MatDialogModule,MatProgressSpinnerModule],
  templateUrl: './add-author.html',
  styleUrl: './add-author.css',
})
export class AddAuthor implements OnInit {
  constructor(public dialogRef: MatDialogRef<AddAuthor>, @Inject(MAT_DIALOG_DATA) public data: any){}
  isUpdate = signal<boolean>(false);
  author = signal<AuthorModel | null>(null);
  authorForm!: FormGroup
  ngOnInit(){
    if(this.data.isUpdate){
      this.isUpdate.set(true);
      this.author.set(this.data.author)
      this.authorForm = this.fb.group({
        name: [this.author()?.name, Validators.required],
        country: [this.author()?.country, Validators.required],
      });
    }
    else{
      this.authorForm = this.fb.group({
        name: ['', Validators.required],
        country: ['', Validators.required],
      });
    }
  }
  private fb = inject(FormBuilder);
  
  authorStore = inject(AuthorStore);


  async submit() {
    if (this.authorForm.invalid) return;

    const author: AuthorHelper = {
      id: this.isUpdate() ? this.author()?.id! : '',
      name: this.authorForm.value.name!,
      country: this.authorForm.value.country!,
    };
    await this.authorStore.addUpdateBook(author,this.isUpdate());
    if(!this.authorStore.isError()){
      this.dialogRef.close();
    }
    
  }
}
