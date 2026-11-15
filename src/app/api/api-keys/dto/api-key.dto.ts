import { ApiKeyExpiry } from './api-key-expiry.enum';
import { ApiKeyScope } from './api-key-scope.enum';

export interface ApiKey {
  id: string;
  name: string;
  prefix: string;
  scopes: ApiKeyScope[];
  createdBy: string;
  createdAt: string;
  lastUsedAt: string | null;
  expiresAt: string | null;
}

export interface ApiKeyDraft {
  name: string;
  scopes: ApiKeyScope[];
  expiry: ApiKeyExpiry;
}

export interface CreatedApiKey {
  key: ApiKey;
  secret: string;
}
