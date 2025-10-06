import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';
import { environment } from '../../environments/environment';
import { 
  LoginRequest, 
  RegisterRequest, 
  AccessTokenResponse, 
  RefreshRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  InfoRequest,
  InfoResponse
} from '../models/api.models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'access_token';
  private readonly REFRESH_TOKEN_KEY = 'refresh_token';
  private currentUserSubject = new BehaviorSubject<any>(null);
  public currentUser$ = this.currentUserSubject.asObservable();

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    // Check if user is already logged in
    const token = this.getToken();
    if (token) {
      this.getUserInfo().subscribe();
    }
  }
  register(request: RegisterRequest): Observable<any> {
    return this.http.post(`${environment.apiUrl.replace('/api', '')}/register`, request);
  }

  login(request: LoginRequest): Observable<AccessTokenResponse> {
    return this.http.post<AccessTokenResponse>(`${environment.apiUrl.replace('/api', '')}/login`, request)
      .pipe(
        tap(response => {
          this.setTokens(response.accessToken, response.refreshToken);
          this.getUserInfo().subscribe();
        })
      );
  }

  logout(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
    this.currentUserSubject.next(null);
    this.router.navigate(['/login']);
  }
  refreshToken(): Observable<AccessTokenResponse> {
    const refreshToken = this.getRefreshToken();
    if (!refreshToken) {
      this.logout();
      throw new Error('No refresh token available');
    }

    const request: RefreshRequest = { refreshToken };
    return this.http.post<AccessTokenResponse>(`${environment.apiUrl.replace('/api', '')}/refresh`, request)
      .pipe(
        tap(response => {
          this.setTokens(response.accessToken, response.refreshToken);
        })
      );
  }

  forgotPassword(request: ForgotPasswordRequest): Observable<any> {
    return this.http.post(`${environment.apiUrl.replace('/api', '')}/forgotPassword`, request);
  }

  resetPassword(request: ResetPasswordRequest): Observable<any> {
    return this.http.post(`${environment.apiUrl.replace('/api', '')}/resetPassword`, request);
  }

  getUserInfo(): Observable<InfoResponse> {
    return this.http.get<InfoResponse>(`${environment.apiUrl.replace('/api', '')}/manage/info`)
      .pipe(
        tap(userInfo => {
          this.currentUserSubject.next(userInfo);
        })
      );
  }

  updateUserInfo(request: InfoRequest): Observable<InfoResponse> {
    return this.http.post<InfoResponse>(`${environment.apiUrl.replace('/api', '')}/manage/info`, request)
      .pipe(
        tap(userInfo => {
          this.currentUserSubject.next(userInfo);
        })
      );
  }

  getToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getRefreshToken(): string | null {
    return localStorage.getItem(this.REFRESH_TOKEN_KEY);
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  getCurrentUser(): any {
    return this.currentUserSubject.value;
  }

  private setTokens(accessToken: string, refreshToken: string): void {
    localStorage.setItem(this.TOKEN_KEY, accessToken);
    localStorage.setItem(this.REFRESH_TOKEN_KEY, refreshToken);
  }
}