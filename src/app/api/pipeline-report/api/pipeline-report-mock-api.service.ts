import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { MockBackendService, notFoundError } from '@moss-api/shared/http';
import { PipelineReportApiService } from './pipeline-report-api.service';
import { PipelineOwner, PipelineReport, PipelineReportQuery } from '../dto/pipeline-report.dto';

@Injectable({ providedIn: 'root' })
export class PipelineReportMockApiService extends PipelineReportApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly fixtures = defer(() => import('../data/pipeline-report-fixtures.data')).pipe(
    map((data) => data.createPipelineReportFixtures()),
    shareReplay(1),
  );

  getPipelineReport(query: PipelineReportQuery): Observable<PipelineReport> {
    return this.fixtures.pipe(
      switchMap((fixtures) =>
        this.mockBackendService.respond(() => {
          const report = fixtures.reports.find((item) => item.ownerId === query.ownerId)?.report;
          if (!report) {
            throw notFoundError();
          }
          return {
            ...report,
            stages: [...this.mockBackendService.visibleRows(report.stages)],
            flows: [...this.mockBackendService.visibleRows(report.flows)],
            dealSizes: [...this.mockBackendService.visibleRows(report.dealSizes)],
            regions: [...this.mockBackendService.visibleRows(report.regions)],
            wonBySource: [...this.mockBackendService.visibleRows(report.wonBySource)],
          };
        }),
      ),
    );
  }

  listPipelineOwners(): Observable<PipelineOwner[]> {
    return this.fixtures.pipe(
      switchMap((fixtures) => this.mockBackendService.respond(() => fixtures.owners)),
    );
  }
}
