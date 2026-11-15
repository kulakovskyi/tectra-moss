import { provideTranslocoScope } from '@jsverse/transloco';
import { PIPELINE_REPORT_SCOPE } from '../data/pipeline-report-scope.data';

export function providePipelineReportScope() {
  return provideTranslocoScope(PIPELINE_REPORT_SCOPE);
}
