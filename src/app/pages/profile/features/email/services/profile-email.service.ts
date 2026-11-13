import { Injectable, computed, inject, signal } from '@angular/core';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { TxClock } from '@tectra-ng/utils/clock';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { AuthApiService, EmailChangeRequested, SessionUser } from '@moss-api/auth';
import { isApiError } from '@moss-api/shared/http';
import { MossSessionService } from '@moss-pages/shared/auth';
import { EMAIL_CODE_ENDING_SOON_MS } from '../data/profile-email.data';
import { PROFILE_EMAIL_SCOPE } from '../data/profile-email-scope.data';
import { formatRemaining } from '../functions/format-remaining';
import { ProfileEmailErrorKey } from '../types/profile-email-error-key.type';
import { ProfileEmailStep } from '../types/profile-email-step.enum';

@Injectable()
export class ProfileEmailService {
  private authApiService = inject(AuthApiService);
  private mossSessionService = inject(MossSessionService);
  private toastService = inject(TxToastService);
  private txClock = inject(TxClock);

  private codeSentToast = translateSignal('toasts.codeSent', {}, PROFILE_EMAIL_SCOPE);
  private changedToast = translateSignal('toasts.changed', {}, PROFILE_EMAIL_SCOPE);

  readonly user = this.mossSessionService.user;
  readonly pending = signal<EmailChangeRequested | null>(null);
  readonly changedEmail = signal<string | null>(null);
  readonly isSendingCode = signal(false);
  readonly isConfirmingCode = signal(false);
  readonly errorKey = signal<ProfileEmailErrorKey | null>(null);

  readonly expiry = this.txClock.countdown(
    computed(() => this.pending()?.expiresAt),
    EMAIL_CODE_ENDING_SOON_MS,
  );
  readonly resend = this.txClock.countdown(computed(() => this.pending()?.resendAt));
  readonly expiresIn = computed(() => formatRemaining(this.expiry.remainingMs()));
  readonly resendIn = computed(() => formatRemaining(this.resend.remainingMs()));
  readonly step = computed(() => {
    if (this.changedEmail()) {
      return ProfileEmailStep.Done;
    }
    return this.pending() ? ProfileEmailStep.Code : ProfileEmailStep.Email;
  });

  requestEmailChange(email: string): Observable<EmailChangeRequested> {
    this.isSendingCode.set(true);
    this.errorKey.set(null);
    return this.authApiService.requestEmailChange(email).pipe(
      tap((pending) => {
        this.pending.set(pending);
        this.toastService.info(this.codeSentToast());
      }),
      catchError((error: unknown) => this.fail(error)),
      finalize(() => this.isSendingCode.set(false)),
    );
  }

  confirmEmailChange(code: string): Observable<SessionUser> {
    this.isConfirmingCode.set(true);
    this.errorKey.set(null);
    return this.authApiService.confirmEmailChange({ code }).pipe(
      tap((user) => {
        this.mossSessionService.updateUser(user);
        this.changedEmail.set(user.email);
        this.pending.set(null);
        this.toastService.success(this.changedToast());
      }),
      catchError((error: unknown) => this.fail(error)),
      finalize(() => this.isConfirmingCode.set(false)),
    );
  }

  editEmail(): void {
    this.pending.set(null);
    this.errorKey.set(null);
  }

  startNewEmailChange(): void {
    this.changedEmail.set(null);
    this.pending.set(null);
    this.errorKey.set(null);
  }

  private fail(error: unknown): Observable<never> {
    this.errorKey.set(toProfileEmailErrorKey(error));
    return EMPTY;
  }
}

function toProfileEmailErrorKey(error: unknown): ProfileEmailErrorKey {
  if (!isApiError(error)) {
    return 'generic';
  }
  if (error.status === 0) {
    return 'offline';
  }
  if (error.status === 429) {
    return 'resendTooSoon';
  }
  const { email, code } = error.fieldErrors;
  if (email === 'same' || email === 'taken') {
    return email;
  }
  if (code) {
    return code === 'expired' ? 'codeExpired' : 'invalidCode';
  }
  return error.status === 422 ? 'checkFields' : 'generic';
}
