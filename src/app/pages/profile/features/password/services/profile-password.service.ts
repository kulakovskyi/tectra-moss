import { Injectable, inject, signal } from '@angular/core';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { AuthApiService, PasswordChangeDraft, PasswordChanged } from '@moss-api/auth';
import { isApiError } from '@moss-api/shared/http';
import { MossSessionService } from '@moss-pages/shared/auth';
import { PROFILE_PASSWORD_SCOPE } from '../data/profile-password-scope.data';
import { ProfilePasswordErrorKey } from '../types/profile-password-error-key.type';

@Injectable()
export class ProfilePasswordService {
  private authApiService = inject(AuthApiService);
  private mossSessionService = inject(MossSessionService);
  private toastService = inject(TxToastService);

  private changedToast = translateSignal('toasts.changed', {}, PROFILE_PASSWORD_SCOPE);

  readonly user = this.mossSessionService.user;
  readonly isChangingPassword = signal(false);
  readonly errorKey = signal<ProfilePasswordErrorKey | null>(null);
  readonly result = signal<PasswordChanged | null>(null);

  changePassword(draft: PasswordChangeDraft): Observable<PasswordChanged> {
    this.isChangingPassword.set(true);
    this.errorKey.set(null);
    return this.authApiService.changePassword(draft).pipe(
      tap((result) => {
        this.result.set(result);
        const user = this.mossSessionService.user();
        if (user) {
          this.mossSessionService.updateUser({ ...user, passwordChangedAt: result.changedAt });
        }
        this.toastService.success(this.changedToast());
      }),
      catchError((error: unknown) => {
        this.errorKey.set(toProfilePasswordErrorKey(error));
        return EMPTY;
      }),
      finalize(() => this.isChangingPassword.set(false)),
    );
  }

  startNewPasswordChange(): void {
    this.result.set(null);
    this.errorKey.set(null);
  }
}

function toProfilePasswordErrorKey(error: unknown): ProfilePasswordErrorKey {
  if (!isApiError(error)) {
    return 'generic';
  }
  if (error.status === 0) {
    return 'offline';
  }
  if (error.status === 429) {
    return 'tooManyAttempts';
  }
  if (error.fieldErrors['currentPassword']) {
    return 'currentInvalid';
  }
  if (error.fieldErrors['newPassword'] === 'sameAsCurrent') {
    return 'sameAsCurrent';
  }
  return error.status === 422 ? 'checkFields' : 'generic';
}
