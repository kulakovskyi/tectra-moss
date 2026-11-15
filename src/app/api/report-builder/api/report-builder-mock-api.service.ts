import { Injectable, inject } from '@angular/core';
import { Observable, defer, shareReplay, switchMap } from 'rxjs';
import { MockBackendService } from '@moss-api/shared/http';
import { ReportBuilderApiService } from './report-builder-api.service';
import { ReportQuery, ReportResult } from '../dto/report.dto';

@Injectable({ providedIn: 'root' })
export class ReportBuilderMockApiService extends ReportBuilderApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly fixtures = defer(() => import('../data/report-builder-fixtures.data')).pipe(
    shareReplay(1),
  );

  runReport(query: ReportQuery): Observable<ReportResult> {
    return this.fixtures.pipe(
      switchMap((data) =>
        this.mockBackendService.respond(() => {
          const result = data.createReportResult(query);
          return { ...result, segments: [...this.mockBackendService.visibleRows(result.segments)] };
        }),
      ),
    );
  }
}
