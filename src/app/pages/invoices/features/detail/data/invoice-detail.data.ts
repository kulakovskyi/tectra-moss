import { TxIconName } from '@tectra-ng/icons';
import { TxExportOptions } from '@tectra-ng/ui/export';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { InvoiceEventKind } from '@moss-api/invoices';

export const INVOICE_EVENT_ICONS: Record<InvoiceEventKind, TxIconName> = {
  [InvoiceEventKind.Created]: 'file-edit',
  [InvoiceEventKind.Duplicated]: 'clone',
  [InvoiceEventKind.Sent]: 'send',
  [InvoiceEventKind.Viewed]: 'eye',
  [InvoiceEventKind.Paid]: 'check-circle',
};

export const INVOICE_LINE_COLUMNS: readonly TxTableColumn[] = [
  { field: 'description', cardTitle: true, width: '22rem', minWidth: '12rem' },
  { field: 'quantity', align: 'end', width: '4rem', minWidth: '4rem' },
  { field: 'unitPrice', align: 'end', width: '7.5rem', minWidth: '7rem' },
  { field: 'amount', align: 'end', width: '7.5rem', minWidth: '7rem' },
];

export const INVOICE_QR_SIZE = 148;

export const INVOICE_PERCENT_FORMAT: Intl.NumberFormatOptions = {
  style: 'percent',
  maximumFractionDigits: 1,
};

export const INVOICE_DATE_FORMAT: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
};

export const INVOICE_PDF_OPTIONS: TxExportOptions = {
  showDate: false,
  pdf: {
    pageSize: 'a4',
    orientation: 'portrait',
    pageNumbers: true,
    gridlines: false,
    fontSize: 10,
  },
};
