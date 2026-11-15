import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { FinanceReportApiService } from '../api/finance-report-api.service';
import { FinanceReportHttpApiService } from '../api/finance-report-http-api.service';
import { FinanceReportMockApiService } from '../api/finance-report-mock-api.service';

export function provideFinanceReportApi(mode: ApiMode): Provider {
  return {
    provide: FinanceReportApiService,
    useExisting: mode === 'http' ? FinanceReportHttpApiService : FinanceReportMockApiService,
  };
}
