// core/interceptors/http-error.interceptor.ts
import { Injectable } from '@angular/core';
import {
  HttpInterceptor, HttpRequest, HttpHandler, HttpErrorResponse
} from '@angular/common/http';
import { MatSnackBar } from '@angular/material/snack-bar';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';

@Injectable()
export class HttpErrorInterceptor implements HttpInterceptor {
  constructor(private snackBar: MatSnackBar) {}

  intercept(req: HttpRequest<any>, next: HttpHandler) {
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        let message = 'An unexpected error occurred';
        if (error.status === 0) {
          message = 'Network error – please try again';
        } else if (error.status === 409) {
          message = 'Order already processed. Please refresh or view your order confirmation.';
        } else if (error.status === 404) {
          message = 'Requested resource not found';
        }
        console.error('HTTP Error:', error); // Log the full error for debugging
        this.snackBar.open(message, 'Close', { duration: 5000 });
        return throwError(() => error);
      })
    );
  }
}
