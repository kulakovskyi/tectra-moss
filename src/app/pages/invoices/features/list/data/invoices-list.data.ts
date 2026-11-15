import { TxTableColumn } from '@tectra-ng/ui/table';
import { InvoicesQuery } from '@moss-api/invoices';
import { InvoicesColumn } from '../types/invoices-column.enum';
import { InvoicesTab } from '../types/invoices-tab.type';

export const INVOICES_PAGE_SIZE = 10;

export const INVOICES_ALL_TAB: InvoicesTab = 'all';

export const INVOICES_INITIAL_FILTERS: InvoicesQuery = {
  page: 1,
  limit: INVOICES_PAGE_SIZE,
  sortField: InvoicesColumn.IssueDate,
  sortOrder: 'desc',
  search: '',
  status: null,
  kind: null,
};

export const INVOICES_COLUMNS: readonly TxTableColumn[] = [
  {
    field: InvoicesColumn.Number,
    sortable: true,
    cardTitle: true,
    width: '10rem',
    minWidth: '9rem',
  },
  { field: InvoicesColumn.Customer, sortable: true, minWidth: '12rem' },
  { field: InvoicesColumn.Status, width: '8rem', minWidth: '8rem' },
  {
    field: InvoicesColumn.IssueDate,
    sortable: true,
    width: '8rem',
    minWidth: '8rem',
    hideInCard: true,
  },
  { field: InvoicesColumn.DueDate, sortable: true, width: '8rem', minWidth: '8rem' },
  { field: InvoicesColumn.Amount, sortable: true, align: 'end', width: '9rem', minWidth: '8rem' },
];

export const INVOICES_SKELETON_COLUMNS = 6;

export const INVOICES_SUMMARY_FORMAT: Intl.NumberFormatOptions = {
  style: 'currency',
  currencyDisplay: 'narrowSymbol',
  maximumFractionDigits: 0,
};
