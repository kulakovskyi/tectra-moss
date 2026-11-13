import { Injectable, inject, signal } from '@angular/core';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, tap, throwError } from 'rxjs';
import {
  AuthApiService,
  AuthSession,
  PasswordResetDraft,
  PasswordResetRequested,
  SignInCredentials,
  SignInResult,
  SignUpDraft,
} from '@moss-api/auth';
import { MossSessionService } from '@moss-pages/shared/auth';
import { isApiError } from '@moss-api/shared/http';
import { AUTH_FLOW_SCOPE } from '../data/auth-flow-scope.data';
import { AuthErrorKey } from '../types/auth-error-key.type';

@Injectable()
export class AuthFlowService {
  private authApiService = inject(AuthApiService);
  private mossSessionService = inject(MossSessionService);
  private toastService = inject(TxToastService);

  private accountCreatedToast = translateSignal('toasts.accountCreated', {}, AUTH_FLOW_SCOPE);
  private passwordChangedToast = translateSignal('toasts.passwordChanged', {}, AUTH_FLOW_SCOPE);

  readonly isSubmitting = signal(false);
  readonly errorKey = signal<AuthErrorKey | null>(null);
  readonly fieldErrors = signal<Record<string, string>>({});
  readonly demoAccounts = this.authApiService.demoAccounts();
  readonly pendingChallenge = this.mossSessionService.pendingChallenge;

  signIn(credentials: SignInCredentials, remember: boolean): Observable<SignInResult> {
    return this.submit(
      this.authApiService
        .signIn(credentials)
        .pipe(
          tap((result) =>
            result.kind === 'session'
              ? this.mossSessionService.startSession(result.session, remember)
              : this.mossSessionService.holdChallenge({ ...result.challenge, remember }),
          ),
        ),
    );
  }

  verifyTwoFactor(code: string): Observable<AuthSession> {
    const challenge = this.mossSessionService.pendingChallenge();
    if (!challenge) {
      return EMPTY;
    }
    return this.submit(
      this.authApiService
        .verifyTwoFactor({ challengeId: challenge.challengeId, code })
        .pipe(tap((session) => this.mossSessionService.startSession(session, challenge.remember))),
    );
  }

  signUp(draft: SignUpDraft): Observable<AuthSession> {
    return this.submit(
      this.authApiService.signUp(draft).pipe(
        tap((session) => {
          this.mossSessionService.startSession(session, true);
          this.toastService.success(this.accountCreatedToast());
        }),
      ),
    );
  }

  requestPasswordReset(email: string): Observable<PasswordResetRequested> {
    return this.submit(this.authApiService.requestPasswordReset(email));
  }

  resetPassword(draft: PasswordResetDraft): Observable<void> {
    return this.submit(
      this.authApiService
        .resetPassword(draft)
        .pipe(tap(() => this.toastService.success(this.passwordChangedToast()))),
    );
  }

  clearErrors(): void {
    this.errorKey.set(null);
    this.fieldErrors.set({});
  }

  private submit<T>(request: Observable<T>): Observable<T> {
    this.isSubmitting.set(true);
    this.clearErrors();
    return request.pipe(
      catchError((error: unknown) => {
        if (!isApiError(error)) {
          return throwError(() => error);
        }
        this.fieldErrors.set(error.fieldErrors);
        this.errorKey.set(toAuthErrorKey(error.status, error.fieldErrors));
        return EMPTY;
      }),
      finalize(() => this.isSubmitting.set(false)),
    );
  }
}

function toAuthErrorKey(status: number, fieldErrors: Record<string, string>): AuthErrorKey {
  if (status === 401) {
    return 'invalidCredentials';
  }
  if (status === 0) {
    return 'offline';
  }
  if (status === 429) {
    return 'tooManyAttempts';
  }
  if (status === 422 && fieldErrors['token']) {
    return 'linkExpired';
  }
  if (status === 422 && fieldErrors['code']) {
    return 'invalidCode';
  }
  return status === 422 ? 'checkFields' : 'generic';
}
