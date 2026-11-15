import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { DealsApiService } from '../api/deals-api.service';
import { DealsHttpApiService } from '../api/deals-http-api.service';
import { DealsMockApiService } from '../api/deals-mock-api.service';

export function provideDealsApi(mode: ApiMode): Provider {
  return {
    provide: DealsApiService,
    useExisting: mode === 'http' ? DealsHttpApiService : DealsMockApiService,
  };
}
