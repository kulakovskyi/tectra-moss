import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { OrgChartApiService } from '../api/org-chart-api.service';
import { OrgChartHttpApiService } from '../api/org-chart-http-api.service';
import { OrgChartMockApiService } from '../api/org-chart-mock-api.service';

export function provideOrgChartApi(mode: ApiMode): Provider {
  return {
    provide: OrgChartApiService,
    useExisting: mode === 'http' ? OrgChartHttpApiService : OrgChartMockApiService,
  };
}
