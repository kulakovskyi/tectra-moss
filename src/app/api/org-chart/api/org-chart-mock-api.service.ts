import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { MockBackendService } from '@moss-api/shared/http';
import { OrgChartApiService } from './org-chart-api.service';
import { OrgChart, OrgChartQuery } from '../dto/org-chart.dto';
import { orgChartSummary, orgPeopleInRegion } from '../functions/org-chart-region';

@Injectable({ providedIn: 'root' })
export class OrgChartMockApiService extends OrgChartApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly fixtures = defer(() => import('../data/org-chart-fixtures.data')).pipe(
    map((data) => data.createOrgChartFixtures()),
    shareReplay(1),
  );

  getOrgChart(query: OrgChartQuery): Observable<OrgChart> {
    return this.fixtures.pipe(
      switchMap((people) =>
        this.mockBackendService.respond(() => {
          const visible = orgPeopleInRegion(
            this.mockBackendService.visibleRows(people),
            query.region,
          );
          return { summary: orgChartSummary(visible), people: visible };
        }),
      ),
    );
  }
}
