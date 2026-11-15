import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { MockBackendService } from '@moss-api/shared/http';
import { DashboardApiService } from './dashboard-api.service';
import { Dashboard } from '../dto/dashboard.dto';

@Injectable({ providedIn: 'root' })
export class DashboardMockApiService extends DashboardApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly fixtures = defer(() => import('../data/dashboard-fixtures.data')).pipe(
    map((data) => data.createDashboardFixtures()),
    shareReplay(1),
  );

  getDashboard(): Observable<Dashboard> {
    return this.fixtures.pipe(
      switchMap((dashboard) =>
        this.mockBackendService.respond(() => ({
          ...dashboard,
          kpis: [...this.mockBackendService.visibleRows(dashboard.kpis)],
          revenue: [...this.mockBackendService.visibleRows(dashboard.revenue)],
          stages: [...this.mockBackendService.visibleRows(dashboard.stages)],
          sellers: [...this.mockBackendService.visibleRows(dashboard.sellers)],
          activity: [...this.mockBackendService.visibleRows(dashboard.activity)],
        })),
      ),
    );
  }
}
