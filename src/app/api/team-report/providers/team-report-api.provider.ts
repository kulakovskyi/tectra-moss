import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { TeamReportApiService } from '../api/team-report-api.service';
import { TeamReportHttpApiService } from '../api/team-report-http-api.service';
import { TeamReportMockApiService } from '../api/team-report-mock-api.service';

export function provideTeamReportApi(mode: ApiMode): Provider {
  return {
    provide: TeamReportApiService,
    useExisting: mode === 'http' ? TeamReportHttpApiService : TeamReportMockApiService,
  };
}
