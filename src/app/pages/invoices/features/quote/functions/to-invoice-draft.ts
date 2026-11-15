import { FormGroup } from '@angular/forms';
import { InvoiceDraft, InvoiceKind } from '@moss-api/invoices';
import { QuoteFormControls } from '../types/quote-form.interface';

export function toInvoiceDraft(form: FormGroup<QuoteFormControls>): InvoiceDraft {
  const { customer, items, terms } = form.getRawValue();
  return {
    kind: InvoiceKind.Quote,
    customerId: customer.customerId,
    lines: items.lines.map((line) => ({
      productId: line.productId,
      description: line.description,
      quantity: line.quantity,
      unitPrice: line.unitPrice,
    })),
    taxRate: terms.taxRate,
    issueDate: terms.issueDate.toISOString(),
    paymentTerms: terms.paymentTerms,
    notes: terms.notes,
  };
}
