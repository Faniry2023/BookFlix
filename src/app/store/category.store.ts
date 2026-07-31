import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { CategoryModel } from "../models/category-model";
import { inject } from "@angular/core";
import { CategoryService } from "../services/category/category.service";
import { ToastrService } from "ngx-toastr";
import { MatSnackBar } from "@angular/material/snack-bar";
import { firstValueFrom } from "rxjs";
import { CategoryAndBookHelper } from "../helper/category-and-book-helper";

export interface CategoryState{
    category: CategoryModel | null;
    categorys: CategoryModel[];
    isLoading: boolean;
    isError: boolean;
    error: string | null;

    categoryAndBook: CategoryAndBookHelper[];
    categorySelect: CategoryModel | null;
}

const initialState: CategoryState ={
    category: null,
    categorys : [] as CategoryModel[],
    isLoading: false,
    isError : false,
    error : null,
    categoryAndBook: [],
    categorySelect: null
}

export const CategoryStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(CategoryService),
        toastr = inject(ToastrService),
        snackBar = inject(MatSnackBar)
    ) =>({
        async addUpdateCategory(payload: CategoryModel, isUpdate: boolean){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const category = await firstValueFrom(service.addUpdateAuthor(payload, isUpdate));
                if(isUpdate){
                    patchState(store,{isLoading: false, category: category, categorys:[category,...store.categorys().filter(b => b.id.toLowerCase() !== b.id.toLowerCase())]});
                    toastr.success('Mise à jours éfféctuer','Succes');
                }else{
                    patchState(store,{isLoading: false, category: category});
                    toastr.success('Ajout d\'une catégorie avec succes','Succes');
                }
            }catch(err: any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                toastr.error(errorMessage,'Erreur');
                //snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },

        async getAll(){
            patchState(store,{isLoading: true, isError: false, error: null, categorys: [] as CategoryModel[]});
            try{
                const listcategory = await firstValueFrom(service.getAll());
                patchState(store,{isLoading: false, categorys: listcategory});
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage});
                snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async get(id: string){
            patchState(store,{isLoading: true, isError: false, error: null, category: null});
            try{
                const category = await firstValueFrom(service.get(id));
                patchState(store,{isLoading: false, category: category});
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
                const newListCategory = store.categorys().filter(b => b.id.toLowerCase() !== id.toLowerCase());
                patchState(store,{isLoading:false,categorys: newListCategory});
                toastr.success('Un catégorie supprimer','Succes')
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                toastr.error(errorMessage,'Erreur');
            }
        },
        async getCategoryAndBook(){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const listcategoryBook = await firstValueFrom(service.getCategAndBook());
                patchState(store,{isLoading: false, categoryAndBook: listcategoryBook});
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage});
                snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        selectOne(id: string){
            patchState(store,{isError:false, error:null,categorySelect: null});
            const select = store.categorys().find( c => c.id === id);

            if(select){
                patchState(store,{categorySelect: select});
            }else{
                patchState(store,{isError: true});
            }
        }
    }))
)