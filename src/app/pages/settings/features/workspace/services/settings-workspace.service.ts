import { Injectable, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { SettingsApiService, WorkspaceSettings, WorkspaceSettingsDraft } from '@moss-api/settings';
import { isApiError } from '@moss-api/shared/http';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { WORKSPACE_LOGO_MAX_BYTES } from '../data/settings-workspace.data';
import { SETTINGS_WORKSPACE_SCOPE } from '../data/settings-workspace-scope.data';
import { readImageFile } from '../functions/read-image-file';

@Injectable()
export class SettingsWorkspaceService {
  private settingsApiService = inject(SettingsApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private savedToast = translateSignal('toasts.saved', {}, SETTINGS_WORKSPACE_SCOPE);
  private logoTooLargeToast = translateSignal('toasts.logoTooLarge', {}, SETTINGS_WORKSPACE_SCOPE);
  private logoFailedToast = translateSignal('toasts.logoFailed', {}, SETTINGS_WORKSPACE_SCOPE);

  readonly workspace = rxResource({
    stream: () => this.settingsApiService.getWorkspace(),
  });

  readonly isSaving = signal(false);
  readonly fieldErrors = signal<Record<string, string>>({});

  reloadWorkspace(): void {
    this.workspace.reload();
  }

  readLogo(file: File): Observable<string> {
    if (file.size > WORKSPACE_LOGO_MAX_BYTES) {
      this.txToastService.error(this.logoTooLargeToast());
      return EMPTY;
    }
    return readImageFile(file).pipe(
      catchError(() => {
        this.txToastService.error(this.logoFailedToast());
        return EMPTY;
      }),
    );
  }

  saveWorkspace(draft: WorkspaceSettingsDraft): Observable<WorkspaceSettings> {
    this.isSaving.set(true);
    this.fieldErrors.set({});
    return this.settingsApiService.updateWorkspace(draft).pipe(
      tap((workspace) => {
        this.workspace.set(workspace);
        this.txToastService.success(this.savedToast());
      }),
      catchError((error: unknown) => {
        if (isApiError(error) && error.status === 422) {
          this.fieldErrors.set(error.fieldErrors);
        }
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSaving.set(false)),
    );
  }
}
