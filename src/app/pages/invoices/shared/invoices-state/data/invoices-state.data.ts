import { TxIconName } from '@tectra-ng/icons';
import { TxPillTone } from '@tectra-ng/ui/pill';
import { TxTagSeverity } from '@tectra-ng/ui/tag';
import { InvoiceKind, InvoiceStatus } from '@moss-api/invoices';

export const INVOICE_STATUS_TONES: Record<InvoiceStatus, TxPillTone> = {
  [InvoiceStatus.Draft]: 'neutral',
  [InvoiceStatus.Sent]: 'info',
  [InvoiceStatus.Overdue]: 'danger',
  [InvoiceStatus.Paid]: 'success',
};

export const INVOICE_STATUS_ICONS: Record<InvoiceStatus, TxIconName> = {
  [InvoiceStatus.Draft]: 'file-edit',
  [InvoiceStatus.Sent]: 'send',
  [InvoiceStatus.Overdue]: 'exclamation-circle',
  [InvoiceStatus.Paid]: 'check-circle',
};

export const INVOICE_KIND_SEVERITIES: Record<InvoiceKind, TxTagSeverity> = {
  [InvoiceKind.Quote]: 'help',
  [InvoiceKind.Invoice]: 'secondary',
};

export const INVOICE_STATUSES: readonly InvoiceStatus[] = Object.values(InvoiceStatus);

export const INVOICE_KINDS: readonly InvoiceKind[] = Object.values(InvoiceKind);
