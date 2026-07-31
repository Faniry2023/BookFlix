import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import * as signalR from '@microsoft/signalr';
import { catchError, Observable, Subject, throwError } from 'rxjs';
import { InfoPaiDevHelper } from '../../helper/paysim/info-pai-dev-helper';
import { ValueQr } from '../../helper/paysim/value-qr';

@Injectable({
  providedIn: 'root',
})
export class PaysimService {
  private httpClient = inject(HttpClient);

  private baseUrlHub = "https://paysim.runasp.net/payhubs";
  private baseUrl = "https://paysim.runasp.net/";

  private projectConnection!: signalR.HubConnection;
  private projectKeepAliveInterval: any;  
  paymentSuccess$ = new Subject<boolean>();
  paymentError$ = new Subject<string>();

  private startKeepAlive(
    connection: signalR.HubConnection,
    existingInterval: any
  ): any {
    // Efface l'ancien intervalle si déjà actif
    if (existingInterval) clearInterval(existingInterval);

    return setInterval(() => {
      if (connection.state === signalR.HubConnectionState.Connected) {
        connection.invoke('Ping')
          .catch(err => console.error('Ping failed:', err));
      }
    }, 15000);
  }
  async connectProject(payId: string): Promise<string>{
    this.projectConnection = new signalR.HubConnectionBuilder()
    .withUrl(`${this.baseUrlHub}?type=project&payId=${payId}`,{withCredentials:true})
    .withAutomaticReconnect()
    .build();

    this.projectConnection.on('PaymentSuccess',(result: boolean) => {
      this.paymentSuccess$.next(result);
    });

    this.projectConnection.on('Error', (msg: string) =>{
      this.paymentError$.next(msg)
    });


    // relance le keep-alive après reconnexion automatique
    this.projectConnection.onreconnected(() => {
      this.projectKeepAliveInterval = this.startKeepAlive(
        this.projectConnection,
        this.projectKeepAliveInterval
      );
    });

    await this.projectConnection.start();
  // console.log('connection id projet : ',this.projectConnection.connectionId)
    // démarre le keep-alive après connexion initiale
    this.projectKeepAliveInterval = this.startKeepAlive(
      this.projectConnection,
      this.projectKeepAliveInterval
    );
    return this.projectConnection.connectionId ?? '';
  }
  // ─── Déconnexion propre ───
  async disconnect(): Promise<void>{
    if(this.projectConnection) await this.projectConnection.stop();
  }
  //create a new Paiment
  getSetupInfo(model: InfoPaiDevHelper):Observable<ValueQr>{
    return this.httpClient.post<ValueQr>(this.baseUrl + 'developer/info/setup', model, {withCredentials:true})
    .pipe(catchError(this.handleError))
  }

  //error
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
