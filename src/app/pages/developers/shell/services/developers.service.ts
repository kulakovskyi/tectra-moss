import { Injectable, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import {
  ApiKeyDraft,
  ApiKeysApiService,
  ApiRequest,
  ApiRequestsQuery,
  CreatedApiKey,
  WebhookSigning,
} from '@moss-api/api-keys';
import { isApiError } from '@moss-api/shared/http';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { DEVELOPERS_INITIAL_FILTERS } from '../data/developers.data';
import { DEVELOPERS_SCOPE } from '../data/developers-scope.data';
import { DevelopersSection } from '../types/developers-section.enum';
import { RequestStatusFilter } from '../types/request-status-filter.type';

@Injectable()
export class DevelopersService {
  private apiKeysApiService = inject(ApiKeysApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private createdToast = translateSignal('toasts.created', {}, DEVELOPERS_SCOPE);
  private revokedToast = translateSignal('toasts.revoked', {}, DEVELOPERS_SCOPE);
  private rotatedToast = translateSignal('toasts.rotated', {}, DEVELOPERS_SCOPE);

  readonly filters = txFilterState({
    key: 'moss.developers.filters',
    initial: DEVELOPERS_INITIAL_FILTERS,
    url: true,
  });

  readonly section = computed(() => this.filters.value().section);
  readonly status = computed(() => this.filters.value().status);

  readonly apiKeys = rxResource({
    stream: () => this.apiKeysApiService.listApiKeys(),
  });

  readonly requests = rxResource({
    params: (): ApiRequestsQuery | undefined => {
      const status = this.status();
      return this.section() === DevelopersSection.Requests
        ? { status: status === 'all' ? null : status }
        : undefined;
    },
    stream: ({ params }) => this.apiKeysApiService.listApiRequests(params),
  });

  readonly requestRows = linkedSignal<ApiRequest[] | undefined, ApiRequest[] | undefined>({
    source: () => (this.requests.hasValue() ? this.requests.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly webhookSigning = rxResource({
    params: () => (this.section() === DevelopersSection.Webhooks ? this.section() : undefined),
    stream: () => this.apiKeysApiService.getWebhookSigning(),
  });

  readonly isCreating = signal(false);
  readonly isRotating = signal(false);
  readonly revokingId = signal<string | null>(null);
  readonly fieldErrors = signal<Record<string, string>>({});

  changeSection(section: DevelopersSection): void {
    this.filters.patch({ section });
  }

  changeStatus(status: RequestStatusFilter): void {
    this.filters.patch({ status });
  }

  clearFieldErrors(): void {
    this.fieldErrors.set({});
  }

  createApiKey(draft: ApiKeyDraft): Observable<CreatedApiKey> {
    this.isCreating.set(true);
    this.fieldErrors.set({});
    return this.apiKeysApiService.createApiKey(draft).pipe(
      tap(() => {
        this.txToastService.success(this.createdToast());
        this.apiKeys.reload();
      }),
      catchError((error: unknown) => {
        if (isApiError(error)) {
          this.fieldErrors.set(error.fieldErrors);
        }
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isCreating.set(false)),
    );
  }

  revokeApiKey(id: string): Observable<void> {
    this.revokingId.set(id);
    return this.apiKeysApiService.revokeApiKey(id).pipe(
      tap(() => {
        this.txToastService.success(this.revokedToast());
        this.apiKeys.reload();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.revokingId.set(null)),
    );
  }

  rotateWebhookSecret(secret: string): Observable<WebhookSigning> {
    this.isRotating.set(true);
    this.fieldErrors.set({});
    return this.apiKeysApiService.rotateWebhookSecret({ secret }).pipe(
      tap((signing) => {
        this.txToastService.success(this.rotatedToast());
        this.webhookSigning.set(signing);
      }),
      catchError((error: unknown) => {
        if (isApiError(error)) {
          this.fieldErrors.set(error.fieldErrors);
        }
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isRotating.set(false)),
    );
  }
}
