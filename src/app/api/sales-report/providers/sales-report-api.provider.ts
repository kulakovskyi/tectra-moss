import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { SalesReportApiService } from '../api/sales-report-api.service';
import { SalesReportHttpApiService } from '../api/sales-report-http-api.service';
import { SalesReportMockApiService } from '../api/sales-report-mock-api.service';

export function provideSalesReportApi(mode: ApiMode): Provider {
  return {
    provide: SalesReportApiService,
    useExisting: mode === 'http' ? SalesReportHttpApiService : SalesReportMockApiService,
  };
}
