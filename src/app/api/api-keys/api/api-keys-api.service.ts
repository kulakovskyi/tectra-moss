import { Observable } from 'rxjs';
import { ApiKey, ApiKeyDraft, CreatedApiKey } from '../dto/api-key.dto';
import { ApiRequest, ApiRequestsQuery } from '../dto/api-request.dto';
import { WebhookSigning, WebhookSigningDraft } from '../dto/webhook-signing.dto';

export abstract class ApiKeysApiService {
  abstract listApiKeys(): Observable<ApiKey[]>;
  abstract createApiKey(draft: ApiKeyDraft): Observable<CreatedApiKey>;
  abstract revokeApiKey(id: string): Observable<void>;
  abstract listApiRequests(query: ApiRequestsQuery): Observable<ApiRequest[]>;
  abstract getWebhookSigning(): Observable<WebhookSigning>;
  abstract rotateWebhookSecret(draft: WebhookSigningDraft): Observable<WebhookSigning>;
}
