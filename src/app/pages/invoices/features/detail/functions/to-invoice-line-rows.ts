import { InvoiceLine } from '@moss-api/invoices';
import { InvoiceLineRow } from '../types/invoice-line-row.interface';

export function toInvoiceLineRows(lines: readonly InvoiceLine[]): InvoiceLineRow[] {
  return lines.map((line) => ({
    id: line.id,
    description: line.description,
    quantity: line.quantity,
    unitPrice: line.unitPrice,
    amount: line.quantity * line.unitPrice,
  }));
}
