import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { CategoryModel } from '../../models/category-model';
import { catchError, Observable, throwError } from 'rxjs';
import { CategoryAndBookHelper } from '../../helper/category-and-book-helper';

@Injectable({
  providedIn: 'root',
})
export class CategoryService {
  private baseUrl = "https://localhost:7085/";
  private httpClient = inject(HttpClient);

  addUpdateAuthor(model: CategoryModel, isUpdate: boolean):Observable<CategoryModel>{
    if(isUpdate){
      return this.httpClient.put<CategoryModel>(this.baseUrl + 'category/update', model, {withCredentials:true})
      .pipe(catchError(this.handleError));
    }
    return this.httpClient.post<CategoryModel>(this.baseUrl + 'category/add', model, {withCredentials: true})
    .pipe(catchError(this.handleError));
  }

  getAll():Observable<CategoryModel[]>{
    return this.httpClient.get<CategoryModel[]>(this.baseUrl + 'category/get/all',{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  get(id: string):Observable<CategoryModel>{
    return this.httpClient.get<CategoryModel>(this.baseUrl + 'category/get/' + id, {withCredentials: true})
    .pipe(catchError(this.handleError));
  }

  delete(id: string):Observable<boolean>{
    return this.httpClient.delete<boolean>(this.baseUrl + 'category/delete/' + id,{withCredentials: true})
    .pipe(catchError(this.handleError));
  }

  getCategAndBook():Observable<CategoryAndBookHelper[]>{
    return this.httpClient.get<CategoryAndBookHelper[]>(this.baseUrl + 'category/get/home')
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
