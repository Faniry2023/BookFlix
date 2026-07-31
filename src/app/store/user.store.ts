import { inject } from "@angular/core";
import { UserModel } from "../models/user-model";
import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { UserService } from "../services/user/user.service";
import { ConfidentialityHelper } from "../helper/confidentiality-helper";
import { firstValueFrom } from "rxjs";
import { UserConfidentialityHelper } from "../helper/user-confidentiality-helper";
import { MatSnackBar } from "@angular/material/snack-bar";
import { UpdateSubscriptionHelper } from "../helper/update-subscription-helper";

export interface UserState{
    user: UserModel | null;
    allUser: UserModel[] | [];
    isError: boolean;
    error: string | null;
    loading: boolean;
    isLogged: boolean;
    isErrorMe: boolean;
}

const initialState: UserState = { 
    user: null,
    allUser: [] as UserModel[],
    isError: false,
    error : null,
    loading: false,
    isLogged: false,
    isErrorMe: false
}

export const UserStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(UserService),
        snackBar = inject(MatSnackBar)
    ) =>({
        async signup(model: ConfidentialityHelper){
            patchState(store, { loading: true, error: null ,isError:false,isLogged:false});
            try{
                const user = await firstValueFrom(service.signup(model));
                patchState(store, { user: user, loading: false,isLogged:true });
            }catch (err: any) {
                
                const msgError = err?.detail;
                
                patchState(store, { error: msgError, loading: false ,isError:true});
                //console.log("detail erreur : " + store.error())
                snackBar.open(msgError,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },

         async Signin(model: UserConfidentialityHelper){
            patchState(store, { loading: true, error: null ,isError:false});
            try{
                const signinOk = await firstValueFrom(service.signin(model));
                patchState(store, {loading: false});
            }catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false ,isError:true});
                snackBar.open(msgError,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async Me(){
            patchState(store, { loading: true, error: null ,isErrorMe:false});
            try{
                const user = await firstValueFrom(service.me());
                patchState(store, { user: user, loading: false,isLogged:true });
            }catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false ,isErrorMe:true});
            }
        },
        async Logout(){
            patchState(store, { loading: true, error: null ,isError:false});
            try{
                 await firstValueFrom(service.logout());
                patchState(store, { user: null, loading: false,isLogged:false });
            }catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false ,isError:true});
                snackBar.open(msgError,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async GetAllUser(){
            patchState(store, { loading: true, error: null ,isError:false,allUser:[] as UserModel[]});
            try{
                const allUser =  await firstValueFrom(service.getAllUser());
                patchState(store, { user: null, loading: false,allUser:allUser });
            }catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false ,isError:true});
                snackBar.open(msgError,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async UpdateLevel(payload: UpdateSubscriptionHelper){
            patchState(store, { loading: true, error: null ,isError:false,user: null});
            try{
                const updateLevelUser = await firstValueFrom(service.updateLevel(payload));
                patchState(store,{loading:false, user: updateLevelUser});
            }catch (err: any) {
                const msgError = err?.detail;
                patchState(store, { error: msgError, loading: false ,isError:true});
                snackBar.open(msgError,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        }

    }))
)