import { Component, computed, inject, signal } from '@angular/core';
import { BookStore } from '../../store/book.store';
import { BookAndImageHelper } from '../../helper/book-and-image-helper';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-new-books',
  imports: [MatProgressSpinner],
  templateUrl: './new-books.html',
  styleUrl: './new-books.css',
})
export class NewBooks {
  router = inject(Router)
  bookStore = inject(BookStore);
  page = signal(0);
  numberPage = signal(0);
  step = signal(4);
  loading = signal(false);

  bookAndImage = signal<BookAndImageHelper[] | []>([]);
  numbers = computed(() => Array.from({length: this.numberPage()},(_, i) => i+1));
  async ngOnInit(){
    this.loading.set(true);
    await this.bookStore.getNewBook(this.page(),this.step());
    if(!this.bookStore.isError()){
      var raims = this.bookStore.count() % this.step();
      var number = Math.floor(this.bookStore.count() / this.step());
      if(this.bookStore.count() != 0){
        if(raims == 0){
          this.numberPage.set(number);
        }else{
          this.numberPage.set(number + 1);
        }
        this.bookAndImage.set(this.bookStore.books());
      }
      this.loading.set(false)
    }else{
      this.loading.set(false);
    }
  }
  goToDetailBook(id_book: string){
    this.bookStore.selectOne(id_book);
    
    this.router.navigate(['/book-detail']);
  }
}
