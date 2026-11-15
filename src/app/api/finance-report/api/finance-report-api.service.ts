import { Observable } from 'rxjs';
import { FinanceReport } from '../dto/finance-report.dto';
import { FinanceReportPeriod } from '../dto/finance-report-period.enum';

export abstract class FinanceReportApiService {
  abstract getFinanceReport(period: FinanceReportPeriod): Observable<FinanceReport>;
}
