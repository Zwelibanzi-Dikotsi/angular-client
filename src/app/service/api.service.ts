import { Injectable } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  constructor(private http: HttpClient) {}

  // Generic CRUD operations
  get<T>(endpoint: string): Observable<T[]> {
    return this.http.get<T[]>(`${environment.apiUrl}/${endpoint}`)
      .pipe(catchError(this.handleError));
  }

  getById<T>(endpoint: string, id: string): Observable<T> {
    return this.http.get<T>(`${environment.apiUrl}/${endpoint}/${id}`)
      .pipe(catchError(this.handleError));
  }

  post<T>(endpoint: string, data: any): Observable<T> {
    return this.http.post<T>(`${environment.apiUrl}/${endpoint}`, data)
      .pipe(catchError(this.handleError));
  }

  put<T>(endpoint: string, id: string, data: any): Observable<T> {
    return this.http.put<T>(`${environment.apiUrl}/${endpoint}/${id}`, data)
      .pipe(catchError(this.handleError));
  }

  delete(endpoint: string, id: string): Observable<any> {
    return this.http.delete(`${environment.apiUrl}/${endpoint}/${id}`)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An unknown error occurred!';
    
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = `Error: ${error.error.message}`;
    } else {
      // Server-side error
      if (error.status === 0) {
        errorMessage = 'Cannot connect to the server. Please check your network connection.';
      } else if (error.error && typeof error.error === 'object') {
        if (error.error.title) {
          errorMessage = error.error.title;
        } else if (error.error.message) {
          errorMessage = error.error.message;
        } else {
          errorMessage = `Server error: ${error.status} ${error.statusText}`;
        }
      } else {
        errorMessage = `Error Code: ${error.status}\nMessage: ${error.statusText || 'Unknown error'}`;
      }
    }
    
    console.error('API Error:', error);
    return throwError(() => errorMessage);
  }
}