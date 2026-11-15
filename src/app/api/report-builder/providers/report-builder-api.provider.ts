import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { ReportBuilderApiService } from '../api/report-builder-api.service';
import { ReportBuilderHttpApiService } from '../api/report-builder-http-api.service';
import { ReportBuilderMockApiService } from '../api/report-builder-mock-api.service';

export function provideReportBuilderApi(mode: ApiMode): Provider {
  return {
    provide: ReportBuilderApiService,
    useExisting: mode === 'http' ? ReportBuilderHttpApiService : ReportBuilderMockApiService,
  };
}
