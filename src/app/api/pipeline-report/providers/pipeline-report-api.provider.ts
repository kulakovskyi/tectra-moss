import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { PipelineReportApiService } from '../api/pipeline-report-api.service';
import { PipelineReportHttpApiService } from '../api/pipeline-report-http-api.service';
import { PipelineReportMockApiService } from '../api/pipeline-report-mock-api.service';

export function providePipelineReportApi(mode: ApiMode): Provider {
  return {
    provide: PipelineReportApiService,
    useExisting: mode === 'http' ? PipelineReportHttpApiService : PipelineReportMockApiService,
  };
}
