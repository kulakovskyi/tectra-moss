import { provideTranslocoScope } from '@jsverse/transloco';
import { SALES_REPORT_SCOPE } from '../data/sales-report-scope.data';

export function provideSalesReportScope() {
  return provideTranslocoScope(SALES_REPORT_SCOPE);
}
