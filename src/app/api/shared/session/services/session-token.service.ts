import { Injectable, signal } from '@angular/core';
import { injectStorage } from '@tectra-ng/utils/filter-state';
import { SESSION_TOKEN_STORAGE_KEY } from '../data/session.data';

@Injectable({ providedIn: 'root' })
export class SessionTokenService {
  private localStorage = injectStorage('local');
  private sessionStorage = injectStorage('session');

  private readonly token = signal<string | null>(
    this.localStorage.getItem(SESSION_TOKEN_STORAGE_KEY) ??
      this.sessionStorage.getItem(SESSION_TOKEN_STORAGE_KEY),
  );
  readonly value = this.token.asReadonly();

  storeToken(token: string, remember: boolean): void {
    this.clearToken();
    (remember ? this.localStorage : this.sessionStorage).setItem(SESSION_TOKEN_STORAGE_KEY, token);
    this.token.set(token);
  }

  clearToken(): void {
    this.localStorage.removeItem(SESSION_TOKEN_STORAGE_KEY);
    this.sessionStorage.removeItem(SESSION_TOKEN_STORAGE_KEY);
    this.token.set(null);
  }
}
