import { provideTranslocoScope } from '@jsverse/transloco';
import { COMPANY_DETAIL_SCOPE } from '../data/company-detail-scope.data';

export function provideCompanyDetailScope() {
  return provideTranslocoScope(COMPANY_DETAIL_SCOPE);
}
