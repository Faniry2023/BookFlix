import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { AuthorModel } from "../models/author-model";
import { inject } from "@angular/core";
import { AuthorService } from "../services/author/author.service";
import { ToastrService } from "ngx-toastr";
import { MatSnackBar } from "@angular/material/snack-bar";
import { firstValueFrom } from "rxjs";
import { AuthorHelper } from "../helper/author-helper";
import { AuthorAndBookHelper } from "../helper/author-and-book-helper";

export interface AuthorState{
    author: AuthorModel | null;
    authors: AuthorModel[];
    authorSelect: AuthorModel | null;
    isLoading: boolean;
    isError: boolean;
    error: string | null;

    authorAndBook: AuthorAndBookHelper[];
}

const initialState: AuthorState ={
    author: null,
    authors : [] as AuthorModel[],
    authorSelect: null,
    isLoading: false,
    isError : false,
    error : null,
    authorAndBook: []
}

export const AuthorStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(AuthorService),
        toastr = inject(ToastrService),
        snackBar = inject(MatSnackBar)
    ) =>({
        async addUpdateBook(payload: AuthorHelper, isUpdate: boolean){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const newAuthor = await firstValueFrom(service.addUpdateAuthor(payload, isUpdate));
                if(isUpdate){
                    patchState(store,{isLoading: false, author: newAuthor, authors:[newAuthor,...store.authors().filter(b => b.id.toLowerCase() !== b.id.toLowerCase())]});
                    toastr.success('Mise à jours éfféctuer','Succes');
                }else{
                    patchState(store,{isLoading: false, author: newAuthor});
                    toastr.success('Ajout du\'un auteur avec succes','Succes');
                }
            }catch(err: any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                toastr.error(errorMessage,'Erreur');
                //snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },

        async getAll(){
            patchState(store,{isLoading: true, isError: false, error: null, authors: [] as AuthorModel[]});
            try{
                const listAuthor = await firstValueFrom(service.getAll());
                patchState(store,{isLoading: false, authors: listAuthor});
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage});
                snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async get(id: string){
            patchState(store,{isLoading: true, isError: false, error: null, author: null});
            try{
                const author = await firstValueFrom(service.get(id));
                patchState(store,{isLoading: false, author: author});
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
                const newListAutho = store.authors().filter(b => b.id.toLowerCase() !== id.toLowerCase());
                patchState(store,{isLoading:false,authors: newListAutho});
                toastr.success('Un Auteur supprimer','Succes')
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                toastr.error(errorMessage,'Erreur');
            }
        },

        async GetAuthorAndBook(){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                var authorAndBook = await firstValueFrom(service.authorAndBook());
                patchState(store,{isLoading: false,authorAndBook: authorAndBook});
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage});
                snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },

        selectOne(id: string){
            patchState(store,{isError:false, error:null,authorSelect: null});
            const select = store.authors().find( a => a.id === id);

            if(select){
                patchState(store,{authorSelect: select});
            }else{
                patchState(store,{isError: true});
            }
        }
    }))
)