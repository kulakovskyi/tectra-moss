import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { SalesReportApiService } from './sales-report-api.service';
import { SalesReport, SalesReportQuery } from '../dto/sales-report.dto';

@Injectable({ providedIn: 'root' })
export class SalesReportHttpApiService extends SalesReportApiService {
  private httpClient = inject(HttpClient);
  private route = 'reports/sales';

  getSalesReport(query: SalesReportQuery): Observable<SalesReport> {
    return this.httpClient
      .get<SalesReport>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }
}
