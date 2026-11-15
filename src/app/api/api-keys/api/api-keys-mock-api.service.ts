import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { MockBackendService } from '@moss-api/shared/http';
import { SessionTokenService } from '@moss-api/shared/session';
import { ApiKeysApiService } from './api-keys-api.service';
import type { ApiKeysMockStore } from '../data/api-keys-mock-store.data';
import { ApiKey, ApiKeyDraft, CreatedApiKey } from '../dto/api-key.dto';
import { ApiRequest, ApiRequestsQuery } from '../dto/api-request.dto';
import { WebhookSigning, WebhookSigningDraft } from '../dto/webhook-signing.dto';

@Injectable({ providedIn: 'root' })
export class ApiKeysMockApiService extends ApiKeysApiService {
  private mockBackendService = inject(MockBackendService);
  private sessionTokenService = inject(SessionTokenService);
  private readonly store = defer(() => import('../data/api-keys-mock-store.data')).pipe(
    map((data) => new data.ApiKeysMockStore()),
    shareReplay(1),
  );

  listApiKeys(): Observable<ApiKey[]> {
    return this.answer((store) => [...this.mockBackendService.visibleRows(store.listApiKeys())]);
  }

  createApiKey(draft: ApiKeyDraft): Observable<CreatedApiKey> {
    return this.answer((store) => store.createApiKey(draft, this.sessionTokenService.value()));
  }

  revokeApiKey(id: string): Observable<void> {
    return this.answer((store) => store.revokeApiKey(id));
  }

  listApiRequests(query: ApiRequestsQuery): Observable<ApiRequest[]> {
    return this.answer((store) => [
      ...this.mockBackendService.visibleRows(store.listApiRequests(query)),
    ]);
  }

  getWebhookSigning(): Observable<WebhookSigning> {
    return this.answer((store) => store.getWebhookSigning());
  }

  rotateWebhookSecret(draft: WebhookSigningDraft): Observable<WebhookSigning> {
    return this.answer((store) => store.rotateWebhookSecret(draft));
  }

  private answer<T>(read: (store: ApiKeysMockStore) => T): Observable<T> {
    return this.store.pipe(
      switchMap((store) => this.mockBackendService.respond(() => read(store))),
    );
  }
}
