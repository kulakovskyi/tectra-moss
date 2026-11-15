import { provideTranslocoScope } from '@jsverse/transloco';
import { FINANCE_REPORT_SCOPE } from '../data/finance-report-scope.data';

export function provideFinanceReportScope() {
  return provideTranslocoScope(FINANCE_REPORT_SCOPE);
}
