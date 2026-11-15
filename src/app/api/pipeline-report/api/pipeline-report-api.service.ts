import { Observable } from 'rxjs';
import { PipelineOwner, PipelineReport, PipelineReportQuery } from '../dto/pipeline-report.dto';

export abstract class PipelineReportApiService {
  abstract getPipelineReport(query: PipelineReportQuery): Observable<PipelineReport>;
  abstract listPipelineOwners(): Observable<PipelineOwner[]>;
}
