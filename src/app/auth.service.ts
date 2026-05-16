import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable } from 'rxjs';
import { tap, timeout } from 'rxjs/operators';
import { environment } from './environment';
import { LoginRequest, RegisterRequest, AuthResponse, AuthUser } from './models';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private apiUrl = `${environment.apiUrl}/auth`;
  private authUserSubject = new BehaviorSubject<AuthUser | null>(this.getUserFromStorage());
  public authUser$ = this.authUserSubject.asObservable();

  constructor(private http: HttpClient) {}

  login(credentials: LoginRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/login`, credentials).pipe(
      timeout(15000),
      tap(response => {
        this.setAuthUser(response);
      })
    );
  }

  register(data: RegisterRequest): Observable<AuthResponse> {
    return this.http.post<AuthResponse>(`${this.apiUrl}/register`, data).pipe(
      timeout(15000),
      tap(response => {
        this.setAuthUser(response);
      })
    );
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_role');
    localStorage.removeItem('auth_user_id');
    this.authUserSubject.next(null);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }

  getRole(): string | null {
    return localStorage.getItem('auth_role');
  }

  isAuthenticated(): boolean {
    return !!this.getToken();
  }

  isAdmin(): boolean {
    return this.getRole() === 'Admin';
  }

  private setAuthUser(response: AuthResponse): void {
    const authUser: AuthUser = {
      token: response.token,
      role: response.role,
      userId: response.userId
    };
    localStorage.setItem('auth_token', response.token);
    localStorage.setItem('auth_role', response.role);
    if (response.userId) {
      localStorage.setItem('auth_user_id', response.userId);
    }
    this.authUserSubject.next(authUser);
  }

  private getUserFromStorage(): AuthUser | null {
    const token = localStorage.getItem('auth_token');
    const role = localStorage.getItem('auth_role');
    if (token && role) {
      return {
        token,
        role: role as 'User' | 'Admin',
        userId: localStorage.getItem('auth_user_id') || undefined
      };
    }
    return null;
  }
}
