import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { HomeBookAuthorHelper } from '../../helper/home-book-author-helper';
import { ListeBookHelper } from '../../helper/liste-book-helper';
import { SearchCategTypeHelper } from '../../helper/search-categ-type-helper';

@Injectable({
  providedIn: 'root',
})
export class ActionProdService {
  private baseUrl = "https://localhost:7085/";
  private httpClient = inject(HttpClient);

  //get book on list and categ

  getBookTypeAndCateg(model: SearchCategTypeHelper):Observable<ListeBookHelper>{
    return this.httpClient.post<ListeBookHelper>(this.baseUrl + 'book/get/catetype', model)
    .pipe(catchError(this.handleError));
  }

  getTopBook(page: number, step: number):Observable<ListeBookHelper>{
    return this.httpClient.get<ListeBookHelper>(this.baseUrl + 'book/get/topbook/' + page + '/' + step)
    .pipe(catchError(this.handleError));
  }
  getNewBook(page: number, step: number):Observable<ListeBookHelper>{
    return this.httpClient.get<ListeBookHelper>(this.baseUrl + 'book/get/newbook/' + page + '/' + step)
    .pipe(catchError(this.handleError));
  }


  private handleError(error: HttpErrorResponse) {
    if (error.error?.title && error.error?.detail) {
      // Erreur ProblemDetails (provenant de .NET 8)
      return throwError(() => ({
        status: error.status,
        title: error.error.title,
        detail: error.error.detail
      }));
    }
    // Erreur générique
    return throwError(() => ({
      status: error.status,
      title: "Erreur inconnue",
      detail: "Une erreur inattendue est survenue."
    }));
  }
}
