import { Component, Directive, ElementRef, inject, input, OnInit, Renderer2 } from '@angular/core';
import { Header } from '../../components/header/header';
import { Bannier } from '../../components/bannier/bannier';
import { Hero } from '../../components/hero/hero';
import { Categorie } from '../../components/categorie/categorie';
import { BestSeller } from '../../components/best-seller/best-seller';
import { NewBooks } from '../../components/new-books/new-books';
import { Authors } from '../../components/authors/authors';
import { Footer } from '../../components/footer/footer';
import { ScrollReveal } from '../../directives/scroll-reveal';
import { PageStore } from '../../store/page.store';
import { UserStore } from '../../store/user.store';

@Component({
  selector: 'app-home',
  imports: [Header,Hero,Categorie,BestSeller,NewBooks,Authors,Footer,ScrollReveal],
  templateUrl: './home.html',
  styleUrl: './home.css',
})

export class Home implements OnInit{
  pageStore = inject(PageStore);
  userStore = inject(UserStore);
  async ngOnInit() {
    this.pageStore.setPageState('home')
    await this.userStore.Me();
  }
}
