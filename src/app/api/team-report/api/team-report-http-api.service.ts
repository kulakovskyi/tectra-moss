import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { TeamReportApiService } from './team-report-api.service';
import { TeamReport } from '../dto/team-report.dto';
import { TeamReportPeriod } from '../dto/team-report-period.enum';

@Injectable({ providedIn: 'root' })
export class TeamReportHttpApiService extends TeamReportApiService {
  private httpClient = inject(HttpClient);
  private route = 'reports/team';

  getTeamReport(period: TeamReportPeriod): Observable<TeamReport> {
    return this.httpClient
      .get<TeamReport>(this.route, { params: buildHttpParams({ period }) })
      .pipe(retryHttpReads());
  }
}
