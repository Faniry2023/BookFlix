import { Component, computed, inject, OnInit, Signal, signal } from '@angular/core';
import { Header } from '../../components/header/header';
import { Footer } from '../../components/footer/footer';
import { Categorie } from "../../components/categorie/categorie";
import { PageStore } from '../../store/page.store';
import { TypeStore } from '../../store/type.store';
import { CategoryStore } from '../../store/category.store';
import { BookStore } from '../../store/book.store';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { SearchCategTypeHelper } from '../../helper/search-categ-type-helper';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-categori-list',
  imports: [Header, Footer,ReactiveFormsModule,MatProgressSpinner],
  templateUrl: './categori-list.html',
  styleUrl: './categori-list.css',
})
export class CategoriList implements OnInit{
  router = inject(Router);
  pageStore = inject(PageStore);
  typeStore = inject(TypeStore);
  categoryStore = inject(CategoryStore);
  bookStore = inject(BookStore);
  id_category = signal<string>('');
  id_type = signal<string>('');
  pageRead = signal(0);
  numberPage = signal(0);
  showNext = signal(false);
  showBack = signal(false);
  step = signal(4);
  fb = inject(FormBuilder);
  search = signal<string>('');

  searchForm = this.fb.group({
    sr: [''],
  })
  numbers = computed(() => Array.from({length: this.numberPage()},(_, i) => i+1));
  async ngOnInit() {
    this.pageStore.setPageState('category')
    await this.categoryStore.getAll();
    if(!this.categoryStore.isError()){
      await this.typeStore.getAll();
      const firstCategory = this.categoryStore.categorys()[0];
      if(this.categoryStore.categorySelect() != null){
        this.typeStore.getByCategory(this.categoryStore.categorySelect()?.id!);
        this.id_category.set(this.categoryStore.categorySelect()?.id!);
      }else{
        this.categoryStore.selectOne(firstCategory.id);
        this.typeStore.getByCategory(firstCategory.id);
        this.id_category.set(firstCategory.id);
      }
      
      const search: SearchCategTypeHelper = {
            page: this.pageRead(),
            step: this.step(),
            category: this.id_category(),
            type: '',
            search_value: ''
          }
      await this.bookStore.GetBookTypeAndCateg(search);
      if(!this.bookStore.isError()){
        this.reloadNumberPage();
      }
    }
  }

  reloadNumberPage(){
    var raims = this.bookStore.count() % this.step();
    var numpage = Math.floor(this.bookStore.count() / this.step());
    this.numberPage.set((raims == 0) ? numpage : numpage + 1);
    this.pageRead.set(0);
    if(this.numberPage() == 1 || this.numberPage() == 0){
      this.showNext.set(false);
    }else{
      this.showNext.set(true);
    }
    this.showBack.set(false);
      
  }
  async searchCateg(id_category: string){
    this.id_category.set(id_category);
    const search: SearchCategTypeHelper = {
      page: 0,
      step: this.step(),
      category: this.id_category(),
      type: '',
      search_value: this.search()
    }
    this.typeStore.getByCategory(id_category);
    this.categoryStore.selectOne(id_category);
    await this.bookStore.GetBookTypeAndCateg(search);
    console.log(this.bookStore.count())
    if(!this.bookStore.isError()){
      this.reloadNumberPage();
    }
  }
  async searchSelect(event: Event){
    const value = (event.target as HTMLSelectElement).value;
    await this.searchCateg(value);
  }
  async searchType(id_type: string){
    this.id_type.set(id_type);
    const search: SearchCategTypeHelper = {
      page: 0,
      step: this.step(),
      category: this.id_category(),
      type: this.id_type(),
      search_value: this.search()
    }
    await this.bookStore.GetBookTypeAndCateg(search);
    if(!this.bookStore.isError()){
      this.reloadNumberPage();
    }
  }
  async searchvalue(){
    const sr = this.searchForm.value.sr!
    this.search.set(sr);
    const search: SearchCategTypeHelper = {
      page: 0,
      step: this.step(),
      category: this.id_category(),
      type: this.id_type(),
      search_value: this.search()
    }
    await this.bookStore.GetBookTypeAndCateg(search);
    if(!this.bookStore.isError()){
      this.reloadNumberPage();
    }
  }

  async nextPage(){
    if(this.numberPage() > 1){
      this.showBack.set(true);
      this.pageRead.set(this.pageRead() + 1);
      const search: SearchCategTypeHelper = {
        page: this.pageRead(),
        step: this.step(),
        category: this.id_category(),
        type: this.id_type(),
        search_value: this.search()
      }
      await this.bookStore.GetBookTypeAndCateg(search);
      if((this.numberPage() - this.pageRead()) == 1){
        this.showNext.set(false);
      }
    }
  }
  async backPage(){
    this.showNext.set(true);
    this.pageRead.set(this.pageRead() -1);
    const search: SearchCategTypeHelper = {
      page: this.pageRead(),
      step: this.step(),
      category: this.id_category(),
      type: this.id_type(),
      search_value: this.search()
    }
    await this.bookStore.GetBookTypeAndCateg(search);
    if(this.pageRead() == 0){
      this.showBack.set(false);
    }
  }
  async changePage(pageOnVue: number){
    this.pageRead.set(pageOnVue -1);
    const search: SearchCategTypeHelper = {
      page: this.pageRead(),
      step: this.step(),
      category: this.id_category(),
      type: this.id_type(),
      search_value: this.search()
    }
    await this.bookStore.GetBookTypeAndCateg(search);
    if(!this.bookStore.isError()){
      this.showBack.set(true);
      this.showNext.set(true);
      if(this.pageRead() == 0){
        this.showBack.set(false);
      }
      if((this.numberPage() - this.pageRead()) == 1){
        this.showNext.set(false)
      }
    }
  }
  goToDetailBook(id_book: string){
    this.bookStore.selectOne(id_book);
    
    this.router.navigate(['/book-detail']);
  }
}
