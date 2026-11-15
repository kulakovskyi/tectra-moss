import { Injectable, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { AccountApiService, SessionsSignedOut } from '@moss-api/account';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { PROFILE_SESSIONS_SCOPE } from '../data/profile-sessions-scope.data';

@Injectable()
export class ProfileSessionsService {
  private accountApiService = inject(AccountApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private toastService = inject(TxToastService);

  private signedOutToast = translateSignal('toasts.signedOut', {}, PROFILE_SESSIONS_SCOPE);
  private othersSignedOutToast = translateSignal(
    'toasts.othersSignedOut',
    {},
    PROFILE_SESSIONS_SCOPE,
  );

  readonly sessions = rxResource({
    stream: () => this.accountApiService.listSessions(),
  });

  readonly sessionsList = computed(() => (this.sessions.hasValue() ? this.sessions.value() : []));
  readonly currentSession = computed(
    () => this.sessionsList().find((session) => session.current) ?? null,
  );
  readonly otherSessionsCount = computed(
    () => this.sessionsList().filter((session) => !session.current).length,
  );
  readonly signingOutId = signal<string | null>(null);
  readonly isSigningOutOthers = signal(false);

  reloadSessions(): void {
    this.sessions.reload();
  }

  signOutSession(id: string): Observable<void> {
    this.signingOutId.set(id);
    return this.accountApiService.signOutSession(id).pipe(
      tap(() => {
        this.toastService.success(this.signedOutToast());
        this.sessions.reload();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.signingOutId.set(null)),
    );
  }

  signOutOtherSessions(): Observable<SessionsSignedOut> {
    this.isSigningOutOthers.set(true);
    return this.accountApiService.signOutOtherSessions().pipe(
      tap(() => {
        this.toastService.success(this.othersSignedOutToast());
        this.sessions.reload();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSigningOutOthers.set(false)),
    );
  }
}
