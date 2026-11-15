import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ReportBuilderApiService } from './report-builder-api.service';
import { ReportQuery, ReportResult } from '../dto/report.dto';

@Injectable({ providedIn: 'root' })
export class ReportBuilderHttpApiService extends ReportBuilderApiService {
  private httpClient = inject(HttpClient);
  private route = 'reports/builder';

  runReport(query: ReportQuery): Observable<ReportResult> {
    return this.httpClient
      .get<ReportResult>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }
}
