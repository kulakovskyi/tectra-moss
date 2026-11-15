import { provideTranslocoScope } from '@jsverse/transloco';
import { COMPANIES_LIST_SCOPE } from '../data/companies-list-scope.data';

export function provideCompaniesListScope() {
  return provideTranslocoScope(COMPANIES_LIST_SCOPE);
}
