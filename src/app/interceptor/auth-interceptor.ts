import { HttpEvent, HttpHandlerFn, HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, EMPTY, from, Observable, switchMap } from 'rxjs';
import { UserStore } from '../store/user.store';

export const authInterceptor: HttpInterceptorFn = (req: HttpRequest<any>,
  next:HttpHandlerFn):Observable<HttpEvent<any>> =>{
    const router = inject(Router);
    const store = inject(UserStore);

    if(req.url.match(/\/(signin|signup|me|''|list-book|list-category|contact)$/)){
      return next(req);
    }

    if(store.user()){
      return next(req);
    }

    return from(store.Me()).pipe(
      switchMap(() => {
        if(store.user()){
          return next(req);
        }else{
          router.navigate(['/login']);
          return EMPTY;
        }
      }),catchError(() =>{
        router.navigate(['/login']);
        return EMPTY;
      })
    )
  }
