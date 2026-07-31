import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { ContactModel } from "../models/contact-model";
import { inject } from "@angular/core";
import { ContactService } from "../services/contact/contact.service";
import { ToastrService } from "ngx-toastr";
import { MatSnackBar } from "@angular/material/snack-bar";
import { firstValueFrom } from "rxjs";


export interface ContactState{
    contact: ContactModel | null;
    isLoading: boolean;
    isError: boolean;
    error: string | null;
}

const initialState: ContactState ={
    contact: null,
    isLoading: false,
    isError : false,
    error : null,
}

export const ContactStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(ContactService),
        snackBar = inject(MatSnackBar)
    ) =>({
        async addContact(payload: ContactModel){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const isSend = await firstValueFrom(service.addContact(payload));
                patchState(store,{isLoading: false});
            }catch(err: any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
    }))
)