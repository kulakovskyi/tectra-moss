import { Injectable, inject } from '@angular/core';
import { translateObjectSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { ERRORS_SCOPE } from '../data/errors-scope.data';
import { asApiError } from '../functions/as-api-error';
import { ApiErrorKey } from '../types/api-error-key.type';
import { ApiError } from '@moss-api/shared/http';

@Injectable({ providedIn: 'root' })
export class ApiErrorsService {
  private toastService = inject(TxToastService);
  private texts = translateObjectSignal('errors', {}, ERRORS_SCOPE);

  toast(error: unknown): void {
    const apiError = asApiError(error);
    if (apiError && (apiError.status === 401 || apiError.status === 0)) {
      return;
    }
    this.toastService.error(this.message(error));
  }

  message(error: unknown): string {
    const apiError = asApiError(error);
    if (apiError?.message && apiError.status !== 403) {
      return apiError.message;
    }
    return this.texts()?.[toApiErrorKey(apiError)] ?? '';
  }
}

function toApiErrorKey(error: ApiError | null): ApiErrorKey {
  if (!error) {
    return 'generic';
  }
  if (error.status === 0) {
    return 'offline';
  }
  if (error.status === 403) {
    return 'forbidden';
  }
  if (error.status === 404) {
    return 'notFound';
  }
  if (error.status === 422) {
    return 'validation';
  }
  return error.status >= 500 ? 'server' : 'generic';
}
