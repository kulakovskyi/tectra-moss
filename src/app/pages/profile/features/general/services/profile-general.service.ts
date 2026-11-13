import { Injectable, inject, signal } from '@angular/core';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, of, switchMap, tap } from 'rxjs';
import { AuthApiService, ProfileDraft, SessionUser } from '@moss-api/auth';
import { isApiError } from '@moss-api/shared/http';
import { MossSessionService } from '@moss-pages/shared/auth';
import { PROFILE_AVATAR_MAX_BYTES } from '../data/profile-general.data';
import { PROFILE_GENERAL_SCOPE } from '../data/profile-general-scope.data';
import { readImageFile } from '../functions/read-image-file';
import { ProfileGeneralErrorKey } from '../types/profile-general-error-key.type';

@Injectable()
export class ProfileGeneralService {
  private authApiService = inject(AuthApiService);
  private mossSessionService = inject(MossSessionService);
  private toastService = inject(TxToastService);

  private savedToast = translateSignal('toasts.saved', {}, PROFILE_GENERAL_SCOPE);
  private photoSavedToast = translateSignal('toasts.photoSaved', {}, PROFILE_GENERAL_SCOPE);
  private photoRemovedToast = translateSignal('toasts.photoRemoved', {}, PROFILE_GENERAL_SCOPE);
  private photoFailedToast = translateSignal('toasts.photoFailed', {}, PROFILE_GENERAL_SCOPE);
  private photoTooLargeToast = translateSignal('toasts.photoTooLarge', {}, PROFILE_GENERAL_SCOPE);

  readonly user = this.mossSessionService.user;
  readonly isSavingProfile = signal(false);
  readonly isSavingPhoto = signal(false);
  readonly errorKey = signal<ProfileGeneralErrorKey | null>(null);

  updateProfile(draft: ProfileDraft): Observable<SessionUser> {
    this.isSavingProfile.set(true);
    this.errorKey.set(null);
    return this.authApiService.updateProfile(draft).pipe(
      tap((user) => {
        this.mossSessionService.updateUser(user);
        this.toastService.success(this.savedToast());
      }),
      catchError((error: unknown) => {
        this.errorKey.set(toProfileGeneralErrorKey(error));
        return EMPTY;
      }),
      finalize(() => this.isSavingProfile.set(false)),
    );
  }

  updatePhoto(file: File | null): Observable<SessionUser> {
    if (file && file.size > PROFILE_AVATAR_MAX_BYTES) {
      this.toastService.error(this.photoTooLargeToast());
      return EMPTY;
    }
    this.isSavingPhoto.set(true);
    const image: Observable<string | null> = file ? readImageFile(file) : of(null);
    return image.pipe(
      switchMap((image) => this.authApiService.updateAvatar({ image })),
      tap((user) => {
        this.mossSessionService.updateUser(user);
        this.toastService.success(file ? this.photoSavedToast() : this.photoRemovedToast());
      }),
      catchError(() => {
        this.toastService.error(this.photoFailedToast());
        return EMPTY;
      }),
      finalize(() => this.isSavingPhoto.set(false)),
    );
  }
}

function toProfileGeneralErrorKey(error: unknown): ProfileGeneralErrorKey {
  if (isApiError(error) && error.status === 0) {
    return 'offline';
  }
  return isApiError(error) && error.status === 422 ? 'checkFields' : 'generic';
}
