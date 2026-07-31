import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthorModel } from '../../models/author-model';
import { catchError, Observable, throwError } from 'rxjs';
import { AuthorHelper } from '../../helper/author-helper';
import { AuthorAndBookHelper } from '../../helper/author-and-book-helper';

@Injectable({
  providedIn: 'root',
})
export class AuthorService {
  private baseUrl = "https://localhost:7085/";
  private httpClient = inject(HttpClient);

  addUpdateAuthor(model: AuthorHelper, isUpdate: boolean):Observable<AuthorModel>{
    if(isUpdate){
      return this.httpClient.put<AuthorModel>(this.baseUrl + 'author/update', model, {withCredentials:true})
      .pipe(catchError(this.handleError));
    }
    console.log(model)
    return this.httpClient.post<AuthorModel>(this.baseUrl + 'author/add', model, {withCredentials: true})
    .pipe(catchError(this.handleError));
  }

  getAll():Observable<AuthorModel[]>{
    return this.httpClient.get<AuthorModel[]>(this.baseUrl + 'author/get/all',{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  get(id: string):Observable<AuthorModel>{
    return this.httpClient.get<AuthorModel>(this.baseUrl + 'author/get/' + id, {withCredentials: true})
    .pipe(catchError(this.handleError));
  }

  delete(id: string):Observable<boolean>{
    return this.httpClient.delete<boolean>(this.baseUrl + 'author/delete/' + id,{withCredentials: true})
    .pipe(catchError(this.handleError));
  }

  authorAndBook():Observable<AuthorAndBookHelper[]>{
    return this.httpClient.get<AuthorAndBookHelper[]>(this.baseUrl + 'author/get/home')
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
