import { Observable } from 'rxjs';
import { SalesReport, SalesReportQuery } from '../dto/sales-report.dto';

export abstract class SalesReportApiService {
  abstract getSalesReport(query: SalesReportQuery): Observable<SalesReport>;
}
