import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { ApiKeysApiService } from '../api/api-keys-api.service';
import { ApiKeysHttpApiService } from '../api/api-keys-http-api.service';
import { ApiKeysMockApiService } from '../api/api-keys-mock-api.service';

export function provideApiKeysApi(mode: ApiMode): Provider {
  return {
    provide: ApiKeysApiService,
    useExisting: mode === 'http' ? ApiKeysHttpApiService : ApiKeysMockApiService,
  };
}
