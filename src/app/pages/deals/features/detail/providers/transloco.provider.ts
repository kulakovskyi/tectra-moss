import { provideTranslocoScope } from '@jsverse/transloco';
import { DEAL_DETAIL_SCOPE } from '../data/deal-detail-scope.data';

export function provideDealDetailScope() {
  return provideTranslocoScope(DEAL_DETAIL_SCOPE);
}
