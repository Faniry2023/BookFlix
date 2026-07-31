import { Component, inject, OnInit, signal } from '@angular/core';
import { MatIcon } from '@angular/material/icon';
import { PageStore } from '../../store/page.store';
import { Router } from '@angular/router';
import { UserStore } from '../../store/user.store';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-header',
  imports: [MatIcon,MatProgressSpinnerModule],
  templateUrl: './header.html',
  styleUrl: './header.css',
})
export class Header implements OnInit{
  hideNavBar = signal<boolean>(false);
  profil_show = signal(false);
  pageStore = inject(PageStore);
  router = inject(Router);
  userStore = inject(UserStore);
  async ngOnInit() {
    if(this.pageStore.page() == 'subscription')
      this.hideNavBar.set(true);
  }
  show(){
    this.profil_show.set(!this.profil_show());
  }
  changePage(page: 'home' | 'list' | 'author' | 'category' | 'contact' | 'subscription'){
    this.pageStore.setPageState(page);
    switch(page){
      case 'list':
        this.router.navigate(['/list-book']);
        break;
      case 'contact':
        this.router.navigate(['/contact']);
        break;
      case 'category':
        this.router.navigate(['/list-category']);
        break;
      case 'subscription':
        this.router.navigate(['/subscription']);
        break;
      default:
        this.router.navigate(['/']);
        break;
    }
  }
  goTo(url: string){
    this.router.navigate([url]);
  }
  async logout(){
    await this.userStore.Logout();
    if(!this.userStore.isLogged()){
      this.goTo('/login')
    }
  }
}
