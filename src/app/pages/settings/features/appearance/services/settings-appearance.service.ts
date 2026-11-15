import { Injectable, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { AppearanceDensity, AppearanceSettings, SettingsApiService } from '@moss-api/settings';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { SETTINGS_APPEARANCE_SCOPE } from '../data/settings-appearance-scope.data';

@Injectable()
export class SettingsAppearanceService {
  private settingsApiService = inject(SettingsApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private densitySavedToast = translateSignal('toasts.densitySaved', {}, SETTINGS_APPEARANCE_SCOPE);

  readonly appearance = rxResource({
    stream: () => this.settingsApiService.getAppearance(),
  });

  readonly density = linkedSignal(
    () =>
      (this.appearance.hasValue() ? this.appearance.value().density : null) ??
      AppearanceDensity.Comfortable,
  );
  readonly isSavingDensity = signal(false);

  reloadAppearance(): void {
    this.appearance.reload();
  }

  saveDensity(density: AppearanceDensity): Observable<AppearanceSettings> {
    const previous = this.density();
    this.density.set(density);
    this.isSavingDensity.set(true);
    return this.settingsApiService.updateAppearance({ density }).pipe(
      tap((appearance) => {
        this.appearance.set(appearance);
        this.txToastService.success(this.densitySavedToast());
      }),
      catchError((error: unknown) => {
        this.density.set(previous);
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSavingDensity.set(false)),
    );
  }
}
