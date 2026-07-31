import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { Dashboard } from './pages/dashboard/dashboard';
import { Login } from './pages/login/login';
import { Subscription } from './pages/subscription/subscription';
import { CategoriList } from './pages/categori-list/categori-list';
import { ListBook } from './pages/list-book/list-book';
import { Signin } from './pages/signin/signin';
import { loggedOutGuard } from './guars/logged-out-guard';
import { loggedInGuard } from './guars/logged-in-guard';
import { Contact } from './pages/contact/contact';
import { BookDetail } from './pages/book-detail/book-detail';

export const routes: Routes = [
    {
        path:'',
        component:Home,
    },
    {
        path:'dashboard',
        component:Dashboard,
        canActivate:[loggedInGuard]
    },
    {
        path:'login',
        component:Login,
        canActivate:[loggedOutGuard]
    },
    {
        path:'signin',
        component:Signin,
        canActivate:[loggedOutGuard]
    },
    {
        path:'book-detail',
        component:BookDetail,
        canActivate:[loggedInGuard]
    },
    {
        path:'subscription',
        component:Subscription,
        canActivate:[loggedInGuard]
    },
    {
        path:'list-category',
        component:CategoriList,
    },
    {
        path:'list-book',
        component:ListBook,
    },
    {
        path:'contact',
        component:Contact,
    },
    {
        path:'**',
        redirectTo:''
    }
];
