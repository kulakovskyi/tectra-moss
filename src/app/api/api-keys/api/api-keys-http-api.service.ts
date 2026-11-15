import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ApiKeysApiService } from './api-keys-api.service';
import { ApiKey, ApiKeyDraft, CreatedApiKey } from '../dto/api-key.dto';
import { ApiRequest, ApiRequestsQuery } from '../dto/api-request.dto';
import { WebhookSigning, WebhookSigningDraft } from '../dto/webhook-signing.dto';

@Injectable({ providedIn: 'root' })
export class ApiKeysHttpApiService extends ApiKeysApiService {
  private httpClient = inject(HttpClient);
  private route = 'api-keys';

  listApiKeys(): Observable<ApiKey[]> {
    return this.httpClient.get<ApiKey[]>(this.route).pipe(retryHttpReads());
  }

  createApiKey(draft: ApiKeyDraft): Observable<CreatedApiKey> {
    return this.httpClient.post<CreatedApiKey>(this.route, draft);
  }

  revokeApiKey(id: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.route}/${id}`);
  }

  listApiRequests(query: ApiRequestsQuery): Observable<ApiRequest[]> {
    return this.httpClient
      .get<ApiRequest[]>(`${this.route}/requests`, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  getWebhookSigning(): Observable<WebhookSigning> {
    return this.httpClient
      .get<WebhookSigning>(`${this.route}/webhook-signing`)
      .pipe(retryHttpReads());
  }

  rotateWebhookSecret(draft: WebhookSigningDraft): Observable<WebhookSigning> {
    return this.httpClient.put<WebhookSigning>(`${this.route}/webhook-signing`, draft);
  }
}
