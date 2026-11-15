import { InvoiceTotals } from '../types/invoice-totals.interface';

export function invoiceTotals(
  lines: readonly { quantity: number; unitPrice: number }[],
  taxRate: number,
): InvoiceTotals {
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
  const tax = Math.round(subtotal * taxRate * 100) / 100;
  return { subtotal, tax, total: subtotal + tax };
}
