import { TxExportFormat, TxExportOptions } from '@tectra-ng/ui/export';
import { TxPillTone } from '@tectra-ng/ui/pill';
import { TxTableColumn } from '@tectra-ng/ui/table';
import {
  BillingCycle,
  BillingInvoiceStatus,
  BillingInvoicesQuery,
  BillingPlanKey,
} from '@moss-api/settings';
import { BillingFilters } from '../types/billing-filters.interface';
import { BillingInvoiceColumn } from '../types/billing-invoice-column.enum';
import { BillingMeterKey } from '../types/billing-meter-key.enum';

export const BILLING_INITIAL_FILTERS: BillingFilters = {
  cycle: BillingCycle.Monthly,
};

export const BILLING_INVOICES_INITIAL_QUERY: BillingInvoicesQuery = {
  page: 1,
  limit: 10,
  sortField: BillingInvoiceColumn.IssuedAt,
  sortOrder: 'desc',
  search: '',
};

export const BILLING_EXPORT_LIMIT = 100;

export const BILLING_PLAN_ORDER: readonly BillingPlanKey[] = [
  BillingPlanKey.Starter,
  BillingPlanKey.Growth,
  BillingPlanKey.Scale,
];

export const BILLING_METER_KEYS: readonly BillingMeterKey[] = [
  BillingMeterKey.Seats,
  BillingMeterKey.Contacts,
  BillingMeterKey.StorageGb,
];

export const BILLING_WARN_RATIO = 0.8;

export const BILLING_DANGER_RATIO = 0.95;

export const BILLING_PERCENT = 100;

export const BILLING_KNOB_SIZE = 148;

export const BILLING_INVOICE_COLUMNS: readonly TxTableColumn[] = [
  {
    field: BillingInvoiceColumn.Number,
    sortable: true,
    cardTitle: true,
    width: '10rem',
    minWidth: '9rem',
  },
  { field: BillingInvoiceColumn.IssuedAt, sortable: true, width: '9rem', minWidth: '8rem' },
  { field: BillingInvoiceColumn.Plan, sortable: true, width: '8rem', minWidth: '7rem' },
  {
    field: BillingInvoiceColumn.Amount,
    sortable: true,
    align: 'end',
    width: '8rem',
    minWidth: '7rem',
  },
  { field: BillingInvoiceColumn.Status, sortable: true, width: '8rem', minWidth: '7rem' },
];

export const BILLING_INVOICE_STATUS_TONES: Readonly<Record<BillingInvoiceStatus, TxPillTone>> = {
  [BillingInvoiceStatus.Paid]: 'success',
  [BillingInvoiceStatus.Open]: 'warn',
  [BillingInvoiceStatus.Refunded]: 'neutral',
};

export const BILLING_EXPORT_FORMATS: readonly TxExportFormat[] = ['csv', 'pdf'];

export const BILLING_EXPORT_OPTIONS: TxExportOptions = {
  pdf: {
    pageSize: 'a4',
    orientation: 'portrait',
    pageNumbers: true,
    fontSize: 10,
  },
};

export const BILLING_SKELETON_PLANS: readonly number[] = [1, 2, 3];
