import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest, HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable, catchError, finalize, tap, throwError } from 'rxjs';
import { AuthService } from './auth.service';
import { LoadingService } from '../services/loading.service';
@Injectable()
export class AuthInterceptorService implements HttpInterceptor{

  constructor(private authService: AuthService,private loadingService: LoadingService) {}
  
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    this.loadingService.show();
    const token = localStorage.getItem('token');
    // Attach Authorization token
      const authReq = token ? req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      }) : req;

     return next.handle(authReq).pipe(
      tap(event => {
    
      }),
      finalize(() => this.loadingService.hide())
    );
  }
}
