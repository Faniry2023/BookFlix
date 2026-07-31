import { HttpClient } from '@angular/common/http';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookStore } from '../../store/book.store';
import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';
import { CategoryStore } from '../../store/category.store';
import { TypeStore } from '../../store/type.store';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { UserStore } from '../../store/user.store';

@Component({
  selector: 'app-book-detail',
  imports: [NgxExtendedPdfViewerModule,MatProgressSpinnerModule],
  templateUrl: './book-detail.html',
  styleUrl: './book-detail.css',
})
export class BookDetail implements OnInit{
  isAuthorize = signal(true);
  isDown = signal(true);
  private route = inject(ActivatedRoute);
  private http = inject(HttpClient);
  bookStore = inject(BookStore);
  categoryStore = inject(CategoryStore);
  typeStore = inject(TypeStore);
  router = inject(Router)
  pdfSrc = signal<Blob | null>(null);
  isLoadingPdf = signal(true);
  loadError = signal(false);
  userStore = inject(UserStore);

  private baseUrl = "https://localhost:7085/"; // adapte à ton environnement

  async ngOnInit() {
    await this.bookStore.get(this.bookStore.bookSelected()?.book.id!)
    if(!this.bookStore.isError()){
      this.bookStore.selectOne(this.bookStore.book()?.book.id!);
      if((this.userStore.user()?.level! + 1) < this.bookStore.bookSelected()?.book.level!){
        console.log('non autoriser')
        this.isAuthorize.set(false)
      }
      if((this.userStore.user()?.level!) < this.bookStore.bookSelected()?.book.level!){
        this.isDown.set(false);
      }
    }
    console.log(this.bookStore.bookSelected());
    await this.loadPdf(this.bookStore.bookSelected()?.book.id!);
  }

  private async loadPdf(id: string) {
    this.isLoadingPdf.set(true);
    this.loadError.set(false);
    try {
      // Récupère le PDF en blob via ton endpoint protégé (cookie envoyé automatiquement)
      const blob = await this.http
        .get(`${this.baseUrl}book/read/${id}`, { responseType: 'blob', withCredentials: true })
        .toPromise();
      this.pdfSrc.set(blob!);
    } catch (err) {
      console.error('Erreur chargement PDF', err);
      this.loadError.set(true);
    } finally {
      this.isLoadingPdf.set(false);
    }
  }

  downloadBook() {
    const id = this.bookStore.bookSelected()?.book.id;
    const book = this.bookStore.bookSelected();
    if (!book) return;

    this.http
      .get(`${this.baseUrl}book/download/${id}`, { responseType: 'blob', withCredentials: true })
      .subscribe({
        next: (blob) => {
          const url = window.URL.createObjectURL(blob);
          const a = document.createElement('a');
          a.href = url;
          a.download = `${book.book.title}.pdf`;
          a.click();
          window.URL.revokeObjectURL(url);
        },
        error: (err) => {
          console.error('Erreur téléchargement', err);
          // TODO: afficher un message d'erreur si quota dépassé, etc.
        },
      });
  }
  goToBooks(){
    this.router.navigate(['/list-category']);
  }
  updateSub(){
    this.router.navigate(['/subscription'])
  }
}
