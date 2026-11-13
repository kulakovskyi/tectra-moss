import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { AuthApiService } from '../api/auth-api.service';
import { AuthHttpApiService } from '../api/auth-http-api.service';
import { AuthMockApiService } from '../api/auth-mock-api.service';

export function provideAuthApi(mode: ApiMode): Provider {
  return {
    provide: AuthApiService,
    useExisting: mode === 'http' ? AuthHttpApiService : AuthMockApiService,
  };
}
