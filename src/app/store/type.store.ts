import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { TypeModel } from "../models/type-model";
import { inject } from "@angular/core";
import { TypeService } from "../services/type/type.service";
import { ToastrService } from "ngx-toastr";
import { MatSnackBar } from "@angular/material/snack-bar";
import { firstValueFrom } from "rxjs";

export interface TypeState{
    type: TypeModel | null;
    types: TypeModel[];
    typeofcategory: TypeModel[];
    isLoading: boolean;
    isError: boolean;
    error: string | null;
    typeSelected: TypeModel | null;
}

const initialState: TypeState ={
    type: null,
    types : [] as TypeModel[],
    typeofcategory: [] as TypeModel[],
    isLoading: false,
    isError : false,
    error : null,
    typeSelected: null
}

export const TypeStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(TypeService),
        toastr = inject(ToastrService),
        snackBar = inject(MatSnackBar)
    ) =>({
        async addUpdate(payload: TypeModel, isUpdate: boolean){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const type = await firstValueFrom(service.addUpdate(payload, isUpdate));
                if(isUpdate){
                    patchState(store,{isLoading: false, type: type, types:[type,...store.types().filter(b => b.id.toLowerCase() !== b.id.toLowerCase())]});
                    toastr.success('Mise à jours éfféctuer','Succes');
                }else{
                    patchState(store,{isLoading: false, type: type});
                    toastr.success('Ajout d\'une Type avec succes','Succes');
                }
            }catch(err: any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                toastr.error(errorMessage,'Erreur');
                //snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },

        async getAll(){
            patchState(store,{isLoading: true, isError: false, error: null, types: [] as TypeModel[]});
            try{
                const listtype = await firstValueFrom(service.getAll());
                patchState(store,{isLoading: false, types: listtype});
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage});
                snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async get(id: string){
            patchState(store,{isLoading: true, isError: false, error: null, type: null});
            try{
                const type = await firstValueFrom(service.get(id));
                patchState(store,{isLoading: false, type: type});
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage});
                snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async delete(id: string){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const isDel = await firstValueFrom(service.delete(id));
                const newListType = store.types().filter(b => b.id.toLowerCase() !== id.toLowerCase());
                patchState(store,{isLoading:false,types: newListType});
                toastr.success('Un catégorie supprimer','Succes')
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                toastr.error(errorMessage,'Erreur');
            }
        },
        getByCategory(idCategory: string){
            patchState(store, { typeofcategory: [] as TypeModel[] });
            const allTypes = store.types(); // récupère la valeur actuelle du signal types()
            const filtered = allTypes.filter(t => t.id_category === idCategory);
            patchState(store, { typeofcategory: filtered });
        },
        selectOne(id: string){
            patchState(store,{isError:false, error:null,typeSelected: null});
            const select = store.types().find( t => t.id === id);

            if(select){
                patchState(store,{typeSelected: select});
            }else{
                patchState(store,{isError: true});
            }
        }
    }))
)