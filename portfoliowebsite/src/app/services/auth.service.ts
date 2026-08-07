import { Injectable, computed, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

import { environment } from '../../environments/environment';
import { LoginRequest, LoginResponse } from '../models/portfolio.models';

const TOKEN_KEY = 'portfolio_token';
const USER_KEY = 'portfolio_user';

/**
 * Handles admin authentication against the PortfolioAPI /Auth endpoints and
 * persists the JWT in localStorage. Exposes reactive signals so the UI can
 * respond to login/logout without manual subscriptions.
 */
@Injectable({ providedIn: 'root' })
export class AuthService {
  private http = inject(HttpClient);
  private base = environment.apiUrl;

  private readonly _token = signal<string | null>(this.readToken());
  readonly username = signal<string | null>(localStorage.getItem(USER_KEY));
  readonly isLoggedIn = computed(() => !!this._token());

  login(credentials: LoginRequest): Observable<LoginResponse> {
    return this.http
      .post<LoginResponse>(`${this.base}/Auth/login`, credentials)
      .pipe(
        tap((res) => {
          localStorage.setItem(TOKEN_KEY, res.token);
          localStorage.setItem(USER_KEY, res.username);
          this._token.set(res.token);
          this.username.set(res.username);
        })
      );
  }

  logout(): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this._token.set(null);
    this.username.set(null);
  }

  getToken(): string | null {
    return this._token();
  }

  private readToken(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }
}
