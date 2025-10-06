import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '../service/auth.service';

export const apiInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  
  // Add authorization header if token exists
  const token = authService.getToken();
  if (token) {
    req = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  // Add Content-Type header for POST/PUT requests
  if (req.method === 'POST' || req.method === 'PUT') {
    req = req.clone({
      setHeaders: {
        'Content-Type': 'application/json'
      }
    });
  }
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'An error occurred';
      
      if (error.status === 401) {
        // Handle unauthorized - redirect to login
        authService.logout();
        errorMessage = 'Unauthorized access. Please login again.';
      } else if (error.status === 0) {
        // Network error or CORS
        errorMessage = 'Unable to connect to the server. Please check your internet connection or try again later.';
      } else if (error.error) {
        // Extract error message from response
        if (typeof error.error === 'string') {
          errorMessage = error.error;
        } else if (error.error.message) {
          errorMessage = error.error.message;
        } else if (error.error.title) {
          errorMessage = error.error.title;
        } else if (error.error.errors) {
          // Handle validation errors
          const validationErrors = Object.values(error.error.errors).flat();
          errorMessage = Array.isArray(validationErrors) ? validationErrors.join(', ') : 'Validation error';
        }
      } else if (error.message) {
        errorMessage = error.message;
      }
      
      return throwError(() => errorMessage);
    })
  );
};