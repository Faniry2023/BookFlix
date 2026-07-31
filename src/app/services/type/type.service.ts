import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { TypeModel } from '../../models/type-model';

@Injectable({
  providedIn: 'root',
})
export class TypeService {
    private baseUrl = "https://localhost:7085/";
  private httpClient = inject(HttpClient);

  addUpdate(model: TypeModel, isUpdate: boolean):Observable<TypeModel>{
    if(isUpdate){
      return this.httpClient.put<TypeModel>(this.baseUrl + 'type/update', model, {withCredentials:true})
      .pipe(catchError(this.handleError));
    }
    return this.httpClient.post<TypeModel>(this.baseUrl + 'type/add', model, {withCredentials: true})
    .pipe(catchError(this.handleError));
  }

  getAll():Observable<TypeModel[]>{
    return this.httpClient.get<TypeModel[]>(this.baseUrl + 'type/get/all',{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  get(id: string):Observable<TypeModel>{
    return this.httpClient.get<TypeModel>(this.baseUrl + 'type/get/' + id, {withCredentials: true})
    .pipe(catchError(this.handleError));
  }

  delete(id: string):Observable<boolean>{
    return this.httpClient.delete<boolean>(this.baseUrl + 'type/delete/' + id,{withCredentials: true})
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
