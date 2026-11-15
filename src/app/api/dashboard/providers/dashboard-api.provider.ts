import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { DashboardApiService } from '../api/dashboard-api.service';
import { DashboardHttpApiService } from '../api/dashboard-http-api.service';
import { DashboardMockApiService } from '../api/dashboard-mock-api.service';

export function provideDashboardApi(mode: ApiMode): Provider {
  return {
    provide: DashboardApiService,
    useExisting: mode === 'http' ? DashboardHttpApiService : DashboardMockApiService,
  };
}
