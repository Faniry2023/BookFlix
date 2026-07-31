import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { AuthorStore } from '../../store/author.store';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-authors',
  imports: [MatProgressSpinnerModule],
  templateUrl: './authors.html',
  styleUrl: './authors.css',
})
export class Authors implements OnInit{
  authorStore = inject(AuthorStore);
  async ngOnInit(){
    await this.authorStore.GetAuthorAndBook();
    console.log(this.authorStore.authorAndBook());
  }
}
