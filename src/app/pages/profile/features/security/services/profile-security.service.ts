import { Injectable, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import {
  AccountApiService,
  TwoFactorBackupCodes,
  TwoFactorSetup,
  TwoFactorStatus,
} from '@moss-api/account';
import { isApiError } from '@moss-api/shared/http';
import { MossSessionService } from '@moss-pages/shared/auth';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { PROFILE_SECURITY_SCOPE } from '../data/profile-security-scope.data';
import { ProfileSecurityErrorKey } from '../types/profile-security-error-key.type';
import { ProfileSecurityStep } from '../types/profile-security-step.enum';

@Injectable()
export class ProfileSecurityService {
  private accountApiService = inject(AccountApiService);
  private mossSessionService = inject(MossSessionService);
  private apiErrorsService = inject(ApiErrorsService);
  private toastService = inject(TxToastService);

  private enabledToast = translateSignal('toasts.enabled', {}, PROFILE_SECURITY_SCOPE);
  private disabledToast = translateSignal('toasts.disabled', {}, PROFILE_SECURITY_SCOPE);
  private regeneratedToast = translateSignal('toasts.regenerated', {}, PROFILE_SECURITY_SCOPE);

  readonly twoFactor = rxResource({
    stream: () => this.accountApiService.getTwoFactor(),
  });

  readonly status = computed(() => (this.twoFactor.hasValue() ? this.twoFactor.value() : null));
  readonly user = this.mossSessionService.user;
  readonly setup = signal<TwoFactorSetup | null>(null);
  readonly step = signal<ProfileSecurityStep | null>(null);
  readonly backupCodes = signal<string[] | null>(null);
  readonly errorKey = signal<ProfileSecurityErrorKey | null>(null);
  readonly isStartingSetup = signal(false);
  readonly isConfirmingSetup = signal(false);
  readonly isRegeneratingCodes = signal(false);
  readonly isDisabling = signal(false);

  reloadTwoFactor(): void {
    this.twoFactor.reload();
  }

  startSetup(): Observable<TwoFactorSetup> {
    this.isStartingSetup.set(true);
    this.errorKey.set(null);
    this.backupCodes.set(null);
    return this.accountApiService.startTwoFactorSetup().pipe(
      tap((setup) => {
        this.setup.set(setup);
        this.step.set(ProfileSecurityStep.Scan);
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isStartingSetup.set(false)),
    );
  }

  showStep(step: ProfileSecurityStep): void {
    this.errorKey.set(null);
    this.step.set(step);
  }

  cancelSetup(): void {
    this.setup.set(null);
    this.step.set(null);
    this.errorKey.set(null);
  }

  confirmSetup(code: string): Observable<TwoFactorBackupCodes> {
    this.isConfirmingSetup.set(true);
    this.errorKey.set(null);
    return this.accountApiService.confirmTwoFactorSetup({ code }).pipe(
      tap((result) => {
        this.applyStatus(result.status);
        this.backupCodes.set(result.codes);
        this.setup.set(null);
        this.step.set(ProfileSecurityStep.Codes);
        this.toastService.success(this.enabledToast());
      }),
      catchError((error: unknown) => {
        this.errorKey.set(toProfileSecurityErrorKey(error));
        return EMPTY;
      }),
      finalize(() => this.isConfirmingSetup.set(false)),
    );
  }

  finishBackupCodes(): void {
    this.backupCodes.set(null);
    this.step.set(null);
  }

  regenerateBackupCodes(): Observable<TwoFactorBackupCodes> {
    this.isRegeneratingCodes.set(true);
    return this.accountApiService.regenerateBackupCodes().pipe(
      tap((result) => {
        this.applyStatus(result.status);
        this.backupCodes.set(result.codes);
        this.toastService.success(this.regeneratedToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isRegeneratingCodes.set(false)),
    );
  }

  disableTwoFactor(): Observable<TwoFactorStatus> {
    this.isDisabling.set(true);
    return this.accountApiService.disableTwoFactor().pipe(
      tap((status) => {
        this.applyStatus(status);
        this.backupCodes.set(null);
        this.step.set(null);
        this.toastService.success(this.disabledToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isDisabling.set(false)),
    );
  }

  private applyStatus(status: TwoFactorStatus): void {
    this.twoFactor.set(status);
    const user = this.mossSessionService.user();
    if (user && user.twoFactorEnabled !== status.enabled) {
      this.mossSessionService.updateUser({ ...user, twoFactorEnabled: status.enabled });
    }
  }
}

function toProfileSecurityErrorKey(error: unknown): ProfileSecurityErrorKey {
  if (!isApiError(error)) {
    return 'generic';
  }
  if (error.status === 0) {
    return 'offline';
  }
  if (error.fieldErrors['code'] === 'invalidCode') {
    return 'invalidCode';
  }
  return error.fieldErrors['code'] === 'expired' ? 'codeExpired' : 'generic';
}
