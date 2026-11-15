import { provideTranslocoScope } from '@jsverse/transloco';
import { REPORT_BUILDER_SCOPE } from '../data/report-builder-scope.data';

export function provideReportBuilderScope() {
  return provideTranslocoScope(REPORT_BUILDER_SCOPE);
}
