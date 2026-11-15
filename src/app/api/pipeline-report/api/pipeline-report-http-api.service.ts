import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { PipelineReportApiService } from './pipeline-report-api.service';
import { PipelineOwner, PipelineReport, PipelineReportQuery } from '../dto/pipeline-report.dto';

@Injectable({ providedIn: 'root' })
export class PipelineReportHttpApiService extends PipelineReportApiService {
  private httpClient = inject(HttpClient);
  private route = 'reports/pipeline';

  getPipelineReport(query: PipelineReportQuery): Observable<PipelineReport> {
    return this.httpClient
      .get<PipelineReport>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  listPipelineOwners(): Observable<PipelineOwner[]> {
    return this.httpClient.get<PipelineOwner[]>(`${this.route}/owners`).pipe(retryHttpReads());
  }
}
