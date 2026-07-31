import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { PushBookHelper } from '../../helper/push-book-helper';
import { catchError, Observable, throwError } from 'rxjs';
import { BookAndImageHelper } from '../../helper/book-and-image-helper';
import { ListeBookHelper } from '../../helper/liste-book-helper';

@Injectable({
  providedIn: 'root',
})
export class BookService {
  private baseUrl = "https://localhost:7085/";
  private httpClient = inject(HttpClient);

  addUpdateBook(model: PushBookHelper, isUpdate: boolean): Observable<BookAndImageHelper>{
    const formData = new FormData();
    formData.append("id_author",model.id_author);
    formData.append("id_category",model.id_category);
    formData.append("id_type",model.id_type)
    formData.append("title",model.title);
    formData.append("description",model.description)
    formData.append("photo",model.image);
    formData.append("livrePdf",model.book);
    formData.append("level",model.level.toString());

    if(isUpdate){
      return this.httpClient.put<BookAndImageHelper>(this.baseUrl + 'book/update',formData,{withCredentials:true})
    .pipe(catchError(this.handleError));
    }
    return this.httpClient.post<BookAndImageHelper>(this.baseUrl + 'book/add',formData,{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  getAll(page: number, step: number): Observable<ListeBookHelper>{
    return this.httpClient.get<ListeBookHelper>(this.baseUrl + 'book/get/all/' + page + '/' +step,{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  get(id: string):Observable<BookAndImageHelper>{
    return this.httpClient.get<BookAndImageHelper>(this.baseUrl + 'book/get/' + id, {withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  delete(id: string): Observable<boolean>{
    return this.httpClient.delete<boolean>(this.baseUrl + 'book/delete/' + id, {withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  getAllCateType(page: number, step: number): Observable<ListeBookHelper>{
    return this.httpClient.get<ListeBookHelper>(this.baseUrl + 'book/get/catetype/' + page + '/' + step)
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
