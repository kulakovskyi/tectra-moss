import { provideTranslocoScope } from '@jsverse/transloco';
import { INVOICES_LIST_SCOPE } from '../data/invoices-list-scope.data';

export function provideInvoicesListScope() {
  return provideTranslocoScope(INVOICES_LIST_SCOPE);
}
