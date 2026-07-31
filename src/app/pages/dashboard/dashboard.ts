import { Component, inject, OnInit, signal } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { AddUpdateBook } from '../../components/dashboard/add-update-book/add-update-book';
import { AddAuthor } from '../../components/dashboard/add-author/add-author';
import { AddCategory } from '../../components/dashboard/add-category/add-category';
import { AddType } from '../../components/dashboard/add-type/add-type';
import { AuthorStore } from '../../store/author.store';
import { PageStore } from '../../store/page.store';
import { Router } from '@angular/router';
import { UserStore } from '../../store/user.store';
import { BookStore } from '../../store/book.store';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { BookModel } from '../../models/book-model';
import { BookAndImageHelper } from '../../helper/book-and-image-helper';
import { Loading } from '../../components/loading/loading';
import { CategoryStore } from '../../store/category.store';
import { TypeStore } from '../../store/type.store';

@Component({
  selector: 'app-dashboard',
  imports: [MatProgressSpinner],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements OnInit{
  bookStore = inject(BookStore);
  pagegeStore = inject(PageStore);
  authorStore = inject(AuthorStore);
  userStore = inject(UserStore);
  categoryStore = inject(CategoryStore);
  typeStore = inject(TypeStore);

  private dialogRefLoading?: MatDialogRef<Loading>;
  private dialog = inject(MatDialog);

  updateAuthor = signal<boolean>(false);
  router = inject(Router);
  opanDialgType = signal<any | null>(null);
  loadingUser = signal(false);

  goTo(url:string,replaceUrl: boolean){
    this.router.navigate([url],{replaceUrl: replaceUrl});
  }  
  async ngOnInit() {
    this.openLoading();
    this.loadingUser.set(true);
    await this.userStore.Me();
    await this.bookStore.getAll(0,4);
    await this.userStore.GetAllUser();
    await this.authorStore.getAll();
    await this.categoryStore.getAll();
    if(!this.userStore.loading()){
      this.loadingUser.set(false);
    }
    this.dialogRefLoading?.close();
    console.log(this.bookStore.books());
  }
  async logout(){
    await this.userStore.Logout();
    this.goTo('/login',true);
  }
  updateBook(item: BookAndImageHelper){
    this.openDialog('book',item,true);
  }
  openDialog(type: 'book' | 'author' | 'type' | 'category', ofData: any, isUpdate: boolean){
    switch(type){
      case 'author':
        this.opanDialgType.set(AddAuthor);
        break;
      case 'category':
        this.opanDialgType.set(AddCategory);
        break;
      case 'type':
        this.opanDialgType.set(AddType);
        break;
      default:
        this.opanDialgType.set(AddUpdateBook);
        break;
    }

    this.dialog.open(this.opanDialgType(),{
      width: '480px',
      maxWidth: '92vw',
      maxHeight: '85vh',
      exitAnimationDuration: '200ms',
      enterAnimationDuration: '200ms',
      autoFocus: false,
      panelClass: 'book-dialog-panel',
      data:{
        'isUpdate' : isUpdate,
        'newData' : ofData
      }
    });
  }
  openLoading(){
    this.dialogRefLoading = this.dialog.open(Loading,{
      width:'10%',
      height:'10%',
      disableClose:true,
      exitAnimationDuration:'10ms',
      enterAnimationDuration:'100ms'
    })
  }
}
