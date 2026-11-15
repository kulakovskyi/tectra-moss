import { provideTranslocoScope } from '@jsverse/transloco';
import { INVOICE_DETAIL_SCOPE } from '../data/invoice-detail-scope.data';

export function provideInvoiceDetailScope() {
  return provideTranslocoScope(INVOICE_DETAIL_SCOPE);
}
