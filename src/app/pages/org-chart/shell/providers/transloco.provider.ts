import { provideTranslocoScope } from '@jsverse/transloco';
import { ORG_CHART_SCOPE } from '../data/org-chart-scope.data';

export function provideOrgChartPageScope() {
  return provideTranslocoScope(ORG_CHART_SCOPE);
}
