import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { FinanceReportApiService } from './finance-report-api.service';
import { FinanceReport } from '../dto/finance-report.dto';
import { FinanceReportPeriod } from '../dto/finance-report-period.enum';

@Injectable({ providedIn: 'root' })
export class FinanceReportHttpApiService extends FinanceReportApiService {
  private httpClient = inject(HttpClient);
  private route = 'reports/finance';

  getFinanceReport(period: FinanceReportPeriod): Observable<FinanceReport> {
    return this.httpClient
      .get<FinanceReport>(this.route, { params: buildHttpParams({ period }) })
      .pipe(retryHttpReads());
  }
}
