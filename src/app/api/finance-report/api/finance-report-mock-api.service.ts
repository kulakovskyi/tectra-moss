import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { MockBackendService } from '@moss-api/shared/http';
import { FinanceReportApiService } from './finance-report-api.service';
import { FinanceReport } from '../dto/finance-report.dto';
import { FinanceReportPeriod } from '../dto/finance-report-period.enum';

@Injectable({ providedIn: 'root' })
export class FinanceReportMockApiService extends FinanceReportApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly fixtures = defer(() => import('../data/finance-report-fixtures.data')).pipe(
    map((data) => data.createFinanceReportFixtures()),
    shareReplay(1),
  );

  getFinanceReport(period: FinanceReportPeriod): Observable<FinanceReport> {
    return this.fixtures.pipe(
      switchMap((fixtures) =>
        this.mockBackendService.respond(() => {
          const report = fixtures[period];
          return {
            ...report,
            weeks: [...this.mockBackendService.visibleRows(report.weeks)],
            cashFlow: [...this.mockBackendService.visibleRows(report.cashFlow)],
            spend: [...this.mockBackendService.visibleRows(report.spend)],
            regions: [...this.mockBackendService.visibleRows(report.regions)],
          };
        }),
      ),
    );
  }
}
