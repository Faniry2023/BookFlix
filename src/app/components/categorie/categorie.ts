import { Component, inject, OnInit } from '@angular/core';
import { CategoryStore } from '../../store/category.store';
import { MatProgressSpinner } from '@angular/material/progress-spinner';
import { Router } from '@angular/router';

@Component({
  selector: 'app-categorie',
  imports: [MatProgressSpinner],
  templateUrl: './categorie.html',
  styleUrl: './categorie.css',
})
export class Categorie implements OnInit{
  categoryStore = inject(CategoryStore);
  router = inject(Router);
  async ngOnInit(){
    await this.categoryStore.getCategoryAndBook();
    await this.categoryStore.getAll();
  }
  selectCategory(id_category: string){
    this.categoryStore.selectOne(id_category);
    this.router.navigate(['/list-category']);
  }

}
