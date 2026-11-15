import { MS_IN_DAY, MS_IN_HOUR, MS_IN_MINUTE, MS_IN_SECOND } from '@tectra-ng/utils/date';
import { pickRandomN } from '@tectra-ng/utils/random';
import { notFoundError, validationError } from '@moss-api/shared/http';
import { ApiKey, ApiKeyDraft, CreatedApiKey } from '../dto/api-key.dto';
import { ApiKeyExpiry } from '../dto/api-key-expiry.enum';
import { ApiKeyScope } from '../dto/api-key-scope.enum';
import { ApiRequest, ApiRequestsQuery } from '../dto/api-request.dto';
import { ApiRequestMethod } from '../dto/api-request-method.enum';
import { ApiRequestStatusClass } from '../dto/api-request-status-class.enum';
import { WebhookSigning, WebhookSigningDraft } from '../dto/webhook-signing.dto';

const REQUEST_COUNT = 4800;
const SECRET_LENGTH = 32;
const SECRET_PREFIX = 'mk_live_';
const PREFIX_LENGTH = SECRET_PREFIX.length + 4;
const MIN_SIGNING_SECRET_LENGTH = 24;
const SECRET_ALPHABET = 'abcdefghijkmnopqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'.split('');

const ACTORS: Record<string, string> = {
  'user-1': 'Olivia Hart',
  'user-2': 'Daniel Reyes',
  'user-3': 'Priya Nair',
  'user-4': 'Tom Becker',
};

const EXPIRY_DAYS: Record<ApiKeyExpiry, number | null> = {
  [ApiKeyExpiry.Month]: 30,
  [ApiKeyExpiry.Quarter]: 90,
  [ApiKeyExpiry.Year]: 365,
  [ApiKeyExpiry.Never]: null,
};

const ENDPOINTS: readonly { method: ApiRequestMethod; path: string; weight: number }[] = [
  { method: ApiRequestMethod.Get, path: '/v1/contacts', weight: 24 },
  { method: ApiRequestMethod.Get, path: '/v1/contacts/{contact}', weight: 16 },
  { method: ApiRequestMethod.Get, path: '/v1/deals', weight: 12 },
  { method: ApiRequestMethod.Get, path: '/v1/deals/{deal}', weight: 8 },
  { method: ApiRequestMethod.Get, path: '/v1/invoices', weight: 9 },
  { method: ApiRequestMethod.Get, path: '/v1/companies', weight: 6 },
  { method: ApiRequestMethod.Post, path: '/v1/contacts', weight: 8 },
  { method: ApiRequestMethod.Post, path: '/v1/deals', weight: 4 },
  { method: ApiRequestMethod.Post, path: '/v1/webhooks/test', weight: 1 },
  { method: ApiRequestMethod.Patch, path: '/v1/contacts/{contact}', weight: 6 },
  { method: ApiRequestMethod.Patch, path: '/v1/deals/{deal}', weight: 3 },
  { method: ApiRequestMethod.Put, path: '/v1/companies/{company}', weight: 2 },
  { method: ApiRequestMethod.Delete, path: '/v1/contacts/{contact}', weight: 1 },
];

const ID_PREFIXES: Record<string, string> = {
  '{contact}': 'ct_',
  '{deal}': 'dl_',
  '{company}': 'co_',
};

export class ApiKeysMockStore {
  private random = seededRandom(20261115);
  private sequence = 0;
  private keys: ApiKey[] = createKeys(Date.now());
  private requests: ApiRequest[] = this.createRequests(Date.now());
  private signing: WebhookSigning = {
    endpointUrl: 'https://hooks.northwind.example.com/moss',
    secretHint: 'x9Qa',
    rotatedAt: new Date(Date.now() - 41 * MS_IN_DAY).toISOString(),
  };

  listApiKeys(): ApiKey[] {
    return this.keys;
  }

  createApiKey(draft: ApiKeyDraft, userId: string | null): CreatedApiKey {
    const name = draft.name.trim();
    if (!name) {
      throw validationError({ name: 'required' });
    }
    if (this.keys.some((key) => key.name.toLowerCase() === name.toLowerCase())) {
      throw validationError({ name: 'taken' });
    }
    if (!draft.scopes.length) {
      throw validationError({ scopes: 'required' });
    }
    const now = Date.now();
    const days = EXPIRY_DAYS[draft.expiry];
    const secret = SECRET_PREFIX + pickRandomN(SECRET_ALPHABET, SECRET_LENGTH).join('');
    this.sequence += 1;
    const key: ApiKey = {
      id: `key-${now.toString(36)}${this.sequence}`,
      name,
      prefix: secret.slice(0, PREFIX_LENGTH),
      scopes: [...draft.scopes],
      createdBy: ACTORS[userId?.replace('mock.', '') ?? ''] ?? ACTORS['user-1'],
      createdAt: new Date(now).toISOString(),
      lastUsedAt: null,
      expiresAt: days === null ? null : new Date(now + days * MS_IN_DAY).toISOString(),
    };
    this.keys = [key, ...this.keys];
    return { key, secret };
  }

  revokeApiKey(id: string): void {
    if (!this.keys.some((key) => key.id === id)) {
      throw notFoundError();
    }
    this.keys = this.keys.filter((key) => key.id !== id);
  }

  listApiRequests(query: ApiRequestsQuery): ApiRequest[] {
    return query.status
      ? this.requests.filter((request) => statusClass(request.status) === query.status)
      : this.requests;
  }

  getWebhookSigning(): WebhookSigning {
    return this.signing;
  }

  rotateWebhookSecret(draft: WebhookSigningDraft): WebhookSigning {
    const secret = draft.secret.trim();
    if (secret.length < MIN_SIGNING_SECRET_LENGTH) {
      throw validationError({ secret: 'tooShort' });
    }
    this.signing = {
      ...this.signing,
      secretHint: secret.slice(-4),
      rotatedAt: new Date().toISOString(),
    };
    return this.signing;
  }

  private createRequests(now: number): ApiRequest[] {
    const prefixes = this.keys.filter((key) => key.lastUsedAt).map((key) => key.prefix);
    const totalWeight = ENDPOINTS.reduce((sum, endpoint) => sum + endpoint.weight, 0);
    let at = now - 40 * MS_IN_SECOND;
    return Array.from({ length: REQUEST_COUNT }, (_, index) => {
      at -= Math.round(this.random() * 36 * MS_IN_SECOND);
      const endpoint = this.pickEndpoint(totalWeight);
      const status = this.pickStatus(endpoint.method);
      return {
        id: `req-${index + 1}`,
        at: new Date(at).toISOString(),
        method: endpoint.method,
        path: endpoint.path.replace(/\{\w+\}/, (part) => this.recordId(part)),
        status,
        latencyMs: this.pickLatency(status),
        keyPrefix: prefixes[index % prefixes.length],
      };
    });
  }

  private pickEndpoint(totalWeight: number): (typeof ENDPOINTS)[number] {
    let roll = this.random() * totalWeight;
    for (const endpoint of ENDPOINTS) {
      roll -= endpoint.weight;
      if (roll <= 0) {
        return endpoint;
      }
    }
    return ENDPOINTS[0];
  }

  private pickStatus(method: ApiRequestMethod): number {
    const roll = this.random();
    if (roll < 0.006) return 503;
    if (roll < 0.014) return 500;
    if (roll < 0.034) return 429;
    if (roll < 0.064) return 404;
    if (roll < 0.079) return 401;
    if (roll < 0.097) return method === ApiRequestMethod.Get ? 400 : 422;
    if (roll < 0.137 && method === ApiRequestMethod.Get) return 304;
    if (method === ApiRequestMethod.Post) return 201;
    if (method === ApiRequestMethod.Delete) return 204;
    return 200;
  }

  private pickLatency(status: number): number {
    if (status === 429) return 3 + Math.round(this.random() * 6);
    if (status >= 500) return 900 + Math.round(this.random() * 2100);
    const base = 28 + this.random() * 120;
    return Math.round(this.random() < 0.06 ? base * 6 : base);
  }

  private recordId(part: string): string {
    return (ID_PREFIXES[part] ?? '') + Math.floor(this.random() * 0xfffff).toString(16);
  }
}

function createKeys(now: number): ApiKey[] {
  const ago = (ms: number) => new Date(now - ms).toISOString();
  const ahead = (ms: number) => new Date(now + ms).toISOString();
  return [
    {
      id: 'key-zapier',
      name: 'Zapier sync',
      prefix: 'mk_live_7Hq2',
      scopes: [ApiKeyScope.ContactsRead, ApiKeyScope.ContactsWrite, ApiKeyScope.DealsRead],
      createdBy: ACTORS['user-1'],
      createdAt: ago(122 * MS_IN_DAY),
      lastUsedAt: ago(40 * MS_IN_SECOND),
      expiresAt: null,
    },
    {
      id: 'key-website',
      name: 'Website lead form',
      prefix: 'mk_live_c4Rw',
      scopes: [ApiKeyScope.ContactsWrite],
      createdBy: ACTORS['user-2'],
      createdAt: ago(208 * MS_IN_DAY),
      lastUsedAt: ago(12 * MS_IN_MINUTE),
      expiresAt: ahead(5 * MS_IN_DAY),
    },
    {
      id: 'key-billing',
      name: 'Billing export',
      prefix: 'mk_live_P9zt',
      scopes: [ApiKeyScope.InvoicesRead],
      createdBy: ACTORS['user-3'],
      createdAt: ago(64 * MS_IN_DAY),
      lastUsedAt: ago(2 * MS_IN_HOUR),
      expiresAt: ahead(301 * MS_IN_DAY),
    },
    {
      id: 'key-warehouse',
      name: 'Data warehouse',
      prefix: 'mk_live_Lm3e',
      scopes: [ApiKeyScope.ContactsRead, ApiKeyScope.DealsRead, ApiKeyScope.InvoicesRead],
      createdBy: ACTORS['user-4'],
      createdAt: ago(31 * MS_IN_DAY),
      lastUsedAt: ago(19 * MS_IN_HOUR),
      expiresAt: null,
    },
    {
      id: 'key-legacy',
      name: 'Old CRM import',
      prefix: 'mk_live_b2Xk',
      scopes: [ApiKeyScope.ContactsWrite, ApiKeyScope.DealsWrite],
      createdBy: ACTORS['user-1'],
      createdAt: ago(402 * MS_IN_DAY),
      lastUsedAt: null,
      expiresAt: ago(18 * MS_IN_DAY),
    },
  ];
}

function statusClass(status: number): ApiRequestStatusClass {
  if (status >= 500) return ApiRequestStatusClass.ServerError;
  if (status >= 400) return ApiRequestStatusClass.ClientError;
  if (status >= 300) return ApiRequestStatusClass.Redirect;
  return ApiRequestStatusClass.Success;
}

function seededRandom(seed: number): () => number {
  let state = seed;
  return () => {
    state = (state + 0x6d2b79f5) | 0;
    let value = Math.imul(state ^ (state >>> 15), 1 | state);
    value = (value + Math.imul(value ^ (value >>> 7), 61 | value)) ^ value;
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}
