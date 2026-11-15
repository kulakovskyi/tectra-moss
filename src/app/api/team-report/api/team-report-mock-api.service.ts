import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { MockBackendService } from '@moss-api/shared/http';
import { TeamReportApiService } from './team-report-api.service';
import { TeamReport } from '../dto/team-report.dto';
import { TeamReportPeriod } from '../dto/team-report-period.enum';

@Injectable({ providedIn: 'root' })
export class TeamReportMockApiService extends TeamReportApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly fixtures = defer(() => import('../data/team-report-fixtures.data')).pipe(
    map((data) => data.createTeamReportFixtures()),
    shareReplay(1),
  );

  getTeamReport(period: TeamReportPeriod): Observable<TeamReport> {
    return this.fixtures.pipe(
      switchMap((fixtures) =>
        this.mockBackendService.respond(() => {
          const report = fixtures[period];
          return {
            ...report,
            reps: [...this.mockBackendService.visibleRows(report.reps)],
            profiles: [...this.mockBackendService.visibleRows(report.profiles)],
            deals: [...this.mockBackendService.visibleRows(report.deals)],
            cycles: [...this.mockBackendService.visibleRows(report.cycles)],
            standings: [...this.mockBackendService.visibleRows(report.standings)],
            activity: [...this.mockBackendService.visibleRows(report.activity)],
          };
        }),
      ),
    );
  }
}
