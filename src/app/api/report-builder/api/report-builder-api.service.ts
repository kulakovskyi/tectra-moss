import { Observable } from 'rxjs';
import { ReportQuery, ReportResult } from '../dto/report.dto';

export abstract class ReportBuilderApiService {
  abstract runReport(query: ReportQuery): Observable<ReportResult>;
}
