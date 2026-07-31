import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { ValueQr } from "../helper/paysim/value-qr";
import { inject } from "@angular/core";
import { PaysimService } from "../services/paysim/paysim.service";
import { InfoPaiDevHelper } from "../helper/paysim/info-pai-dev-helper";
import { firstValueFrom } from "rxjs";
import { MatSnackBar } from "@angular/material/snack-bar";

export interface PaysimState{
    valueqr: ValueQr | null;
    isError: boolean;
    error: string | null;
    loading: boolean;
    isValide: boolean;
    projectConnectionId: string | null;
}

const initialState: PaysimState = {
    valueqr: null,
    isError: false,
    error: null,
    loading: false,
    isValide: false,
    projectConnectionId: null
}

export const PaysimStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(PaysimService),
        snackBar = inject(MatSnackBar)
    ) =>({
        async getInfo(model: InfoPaiDevHelper){
            patchState(store,{loading:true, isError: false, error: null, valueqr: null});
            try{
                const valueQr = await firstValueFrom(service.getSetupInfo(model));
                patchState(store,{loading: false, valueqr: valueQr});
            }catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false ,isError:true});
                snackBar.open(msgError,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async connectProject(projectId: string):Promise<void>{
            try{
                const connectionId = await service.connectProject(projectId);

                //Ecouter PaymentSucces
                service.paymentSuccess$.subscribe((ok) =>{
                    if(ok) patchState(store,{isValide: true});
                });
                service.paymentError$.subscribe((msg) =>{
                    patchState(store,{error: msg});
                })
                patchState(store,{projectConnectionId: connectionId});
            }catch(e){
                console.error('Erreur connexion projet Hub:', e);
            }
        },
        async disconnect(): Promise<void> {
            await service.disconnect();
        },
        reset(): void {
            patchState(store, initialState);
        },
        resetError():void{
            patchState(store,{error:null});
        }
    }))
)