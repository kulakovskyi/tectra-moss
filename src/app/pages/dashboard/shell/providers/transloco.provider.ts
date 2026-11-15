import { provideTranslocoScope } from '@jsverse/transloco';
import { DASHBOARD_SCOPE } from '../data/dashboard-scope.data';

export function provideDashboardScope() {
  return provideTranslocoScope(DASHBOARD_SCOPE);
}
