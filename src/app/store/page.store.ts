import { patchState, signalStore, withMethods, withState } from "@ngrx/signals"

export interface PageState{
    page : 'home' | 'list' | 'author' | 'category' | 'contact' | 'subscription'
}

const initialState: PageState = {
    page: 'home'
}

export const PageStore = signalStore(
    { providedIn: 'root' },
    withState(initialState),
    withMethods((store,
        //methode
    ) =>({
        async setPageState(page: 'home' | 'list' | 'author' | 'category' | 'contact' | 'subscription'){
            patchState(store,{page:page});
            localStorage.setItem('page',page);
        }
    }))
)