import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { MockBackendService, notFoundError } from '@moss-api/shared/http';
import { SalesReportApiService } from './sales-report-api.service';
import { SalesReport, SalesReportQuery } from '../dto/sales-report.dto';

@Injectable({ providedIn: 'root' })
export class SalesReportMockApiService extends SalesReportApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly fixtures = defer(() => import('../data/sales-report-fixtures.data')).pipe(
    map((data) => data.createSalesReportFixtures()),
    shareReplay(1),
  );

  getSalesReport(query: SalesReportQuery): Observable<SalesReport> {
    return this.fixtures.pipe(
      switchMap((reports) =>
        this.mockBackendService.respond(() => {
          const report = reports[query.period];
          if (!report) {
            throw notFoundError();
          }
          return {
            ...report,
            reps: [...this.mockBackendService.visibleRows(report.reps)],
            plan: [...this.mockBackendService.visibleRows(report.plan)],
            bridge: {
              ...report.bridge,
              changes: [...this.mockBackendService.visibleRows(report.bridge.changes)],
            },
            forecast: [...this.mockBackendService.visibleRows(report.forecast)],
            winRates: [...this.mockBackendService.visibleRows(report.winRates)],
          };
        }),
      ),
    );
  }
}
