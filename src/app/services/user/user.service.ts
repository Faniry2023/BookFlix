import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { UserConfidentialityHelper } from '../../helper/user-confidentiality-helper';
import { UserModel } from '../../models/user-model';
import { ConfidentialityHelper } from '../../helper/confidentiality-helper';
import { UpdateSubscriptionHelper } from '../../helper/update-subscription-helper';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private baseUrl = "https://localhost:7085/";
  private httpClient = inject(HttpClient);

  signup(model: ConfidentialityHelper):Observable<UserModel>{
    return this.httpClient.post<UserModel>(this.baseUrl + 'signup',model,{withCredentials:true})
    .pipe(catchError(this.handleError));
  };

  signin(model: UserConfidentialityHelper):Observable<boolean>{
    return this.httpClient.post<boolean>(this.baseUrl + 'signin', model)
    .pipe(catchError(this.handleError));
  }

  me():Observable<UserModel>{
    return this.httpClient.get<UserModel>(this.baseUrl + 'me',{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  logout():Observable<void>{
    return this.httpClient.post<void>(this.baseUrl + 'logout',{},{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  getAllUser():Observable<UserModel[]>{
    return this.httpClient.get<UserModel[]>(this.baseUrl + 'get/all/user',{withCredentials:true})
    .pipe(catchError(this.handleError));
  }

  updateLevel(model: UpdateSubscriptionHelper): Observable<UserModel>{
    return this.httpClient.put<UserModel>(this.baseUrl + 'subscription/update', model, {withCredentials: true})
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
