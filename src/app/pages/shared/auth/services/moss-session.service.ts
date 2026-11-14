import { Injectable, computed, inject, signal } from '@angular/core';
import { Observable, catchError, finalize, firstValueFrom, map, of } from 'rxjs';
import { AuthApiService, AuthSession, SessionUser } from '@moss-api/auth';
import { isApiError } from '@moss-api/shared/http';
import { PendingChallenge } from '../types/pending-challenge.interface';
import { SessionTokenService } from '@moss-api/shared/session';

@Injectable({ providedIn: 'root' })
export class MossSessionService {
  private authApiService = inject(AuthApiService);
  private sessionTokenService = inject(SessionTokenService);

  private readonly currentUser = signal<SessionUser | null>(null);
  private readonly challenge = signal<PendingChallenge | null>(null);

  readonly user = this.currentUser.asReadonly();
  readonly isUnreachable = signal(false);
  readonly isSignedIn = computed(() => this.currentUser() !== null);
  readonly pendingChallenge = this.challenge.asReadonly();

  restoreSession(): Promise<void> {
    if (!this.sessionTokenService.value()) {
      return Promise.resolve();
    }
    return firstValueFrom(
      this.authApiService.getCurrentUser().pipe(
        map((user) => this.currentUser.set(user)),
        catchError((error: unknown) => {
          if (isApiError(error) && error.status === 401) {
            this.sessionTokenService.clearToken();
          } else {
            this.isUnreachable.set(true);
          }
          return of(undefined);
        }),
      ),
    );
  }

  startSession(session: AuthSession, remember: boolean): void {
    this.isUnreachable.set(false);
    this.sessionTokenService.storeToken(session.token, remember);
    this.currentUser.set(session.user);
    this.challenge.set(null);
  }

  updateUser(user: SessionUser): void {
    this.currentUser.set(user);
  }

  holdChallenge(challenge: PendingChallenge): void {
    this.challenge.set(challenge);
  }

  signOut(): Observable<void> {
    return this.authApiService.signOut().pipe(
      catchError(() => of(undefined)),
      finalize(() => this.endSession()),
    );
  }

  endSession(): void {
    this.sessionTokenService.clearToken();
    this.currentUser.set(null);
    this.challenge.set(null);
  }
}
