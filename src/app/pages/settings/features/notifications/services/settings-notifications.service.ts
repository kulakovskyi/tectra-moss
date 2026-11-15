import { Injectable, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { NotificationPreferences, NotificationRule, SettingsApiService } from '@moss-api/settings';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { SETTINGS_NOTIFICATIONS_SCOPE } from '../data/settings-notifications-scope.data';

@Injectable()
export class SettingsNotificationsService {
  private settingsApiService = inject(SettingsApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private savedToast = translateSignal('toasts.saved', {}, SETTINGS_NOTIFICATIONS_SCOPE);

  readonly preferences = rxResource({
    stream: () => this.settingsApiService.getNotifications(),
  });

  readonly isSaving = signal(false);

  reloadPreferences(): void {
    this.preferences.reload();
  }

  savePreferences(rules: NotificationRule[]): Observable<NotificationPreferences> {
    this.isSaving.set(true);
    return this.settingsApiService.updateNotifications(rules).pipe(
      tap((preferences) => {
        this.preferences.set(preferences);
        this.txToastService.success(this.savedToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSaving.set(false)),
    );
  }
}
