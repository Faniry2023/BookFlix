import { patchState, signalStore, withMethods, withState } from "@ngrx/signals";
import { BookAndImageHelper } from "../helper/book-and-image-helper";
import { inject } from "@angular/core";
import { BookService } from "../services/book/book.service";
import { PushBookHelper } from "../helper/push-book-helper";
import { firstValueFrom } from "rxjs";
import { MatSnackBar } from '@angular/material/snack-bar';
import { ToastrService } from "ngx-toastr";
import { ActionProdService } from "../services/actionProd/action-prod.service";
import { SearchCategTypeHelper } from "../helper/search-categ-type-helper";

export interface BookState{
    books: BookAndImageHelper[];
    book: BookAndImageHelper | null;
    page: number;
    count: number;
    isLoading: boolean;
    error: string | null;
    isError: boolean;
    bookSelected: BookAndImageHelper | null;
}

const initialState: BookState = {
    books: [] as BookAndImageHelper[],
    book: null,
    page: 0,
    count: 0,
    isLoading: false,
    error: null,
    isError : false,
    bookSelected: null
}

export const BookStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        service = inject(BookService),
        actionService = inject(ActionProdService),
        snackBar = inject(MatSnackBar),
        toastr = inject(ToastrService)
    ) =>({
        async addUpdateBook(payload: PushBookHelper, isUpdate: boolean){
            patchState(store,{isLoading: true, isError: false, error: null});
            try{
                const book = await firstValueFrom(service.addUpdateBook(payload, isUpdate));
                if(isUpdate){
                    patchState(store,{isLoading: false, book: book, books:[book,...store.books().filter(b => b.book.id.toLowerCase() !== b.book.id.toLowerCase())]});
                    toastr.success('Mise à jours éfféctuer','Succes');
                }else{
                    patchState(store,{isLoading: false, book: book});
                    toastr.success('Ajout du livre avec succes','Succes');
                }
            }catch(err: any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                toastr.error(errorMessage,'Erreur');
                //snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },

        async getAll(page: number, step: number){
            patchState(store,{isLoading: true, isError: false, error: null, books: [] as BookAndImageHelper[]});
            try{
                const listBookHelper = await firstValueFrom(service.getAll(page, step));
                patchState(store,{isLoading: false, books: listBookHelper.books, page: listBookHelper.page, count: listBookHelper.count});
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage});
                snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async GetBookTypeAndCateg(model: SearchCategTypeHelper){
            patchState(store,{isLoading: true, isError: false, error: null, books: [] as BookAndImageHelper[]});
            try{
                const listBookHelper = await firstValueFrom(actionService.getBookTypeAndCateg(model));
                patchState(store,{isLoading: false, books: listBookHelper.books, page: listBookHelper.page, count: listBookHelper.count});
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage});
                snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async GetTopBook(page: number,step: number){
            patchState(store,{isLoading: true, isError: false, error: null, books: [] as BookAndImageHelper[]});
            try{
                const listBookHelper = await firstValueFrom(actionService.getTopBook(page, step));
                patchState(store,{isLoading: false, books: listBookHelper.books, page: listBookHelper.page, count: listBookHelper.count});
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage});
                snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async getNewBook(page: number,step: number){
            patchState(store,{isLoading: true, isError: false, error: null, books: [] as BookAndImageHelper[]});
            try{
                const listBookHelper = await firstValueFrom(actionService.getNewBook(page, step));
                patchState(store,{isLoading: false, books: listBookHelper.books, page: listBookHelper.page, count: listBookHelper.count});
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage});
                snackBar.open(errorMessage,'Fermer',{ duration: 5000, panelClass:'error-snackbar'});
            }
        },
        async get(id: string){
            patchState(store,{isLoading: true, isError: false, error: null, book: null});
            try{
                const book = await firstValueFrom(service.get(id));
                patchState(store,{isLoading: false, book: book});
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
                const newListBook = store.books().filter(b => b.book.id.toLowerCase() !== id.toLowerCase());
                patchState(store,{isLoading:false,books: newListBook});
                toastr.success('Un livre supprimer','Succes')
            }catch(err:any){
                const errorMessage = err?.detail;
                patchState(store,{isLoading: false, isError: true, error: errorMessage})
                toastr.error(errorMessage,'Erreur');
            }
        },
        selectOne(id: string){
            patchState(store,{isError:false, error:null,bookSelected: null});
            const select = store.books().find( b => b.book.id === id);

            if(select){
                patchState(store,{bookSelected: select});
            }else{
                patchState(store,{isError: true});
            }
        }
        
    }))
)