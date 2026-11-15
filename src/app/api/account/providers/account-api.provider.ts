import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { AccountApiService } from '../api/account-api.service';
import { AccountHttpApiService } from '../api/account-http-api.service';
import { AccountMockApiService } from '../api/account-mock-api.service';

export function provideAccountApi(mode: ApiMode): Provider {
  return {
    provide: AccountApiService,
    useExisting: mode === 'http' ? AccountHttpApiService : AccountMockApiService,
  };
}
