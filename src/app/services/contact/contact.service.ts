import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { ContactModel } from '../../models/contact-model';

@Injectable({
  providedIn: 'root',
})
export class ContactService {
  private baseUrl = "https://localhost:7085/";
  private httpClient = inject(HttpClient);


  addContact(model: ContactModel):Observable<boolean>{
    return this.httpClient.post<boolean>(this.baseUrl + 'contact/add', model)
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
