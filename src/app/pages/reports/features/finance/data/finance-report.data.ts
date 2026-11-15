import { TxTableColumn } from '@tectra-ng/ui/table';
import { TxExportFormat } from '@tectra-ng/ui/export';
import { FinanceReportPeriod } from '@moss-api/finance-report';
import { FinanceReportFilters } from '../types/finance-report-filters.interface';

export const FINANCE_REPORT_INITIAL_FILTERS: FinanceReportFilters = {
  period: FinanceReportPeriod.Quarter,
};

export const FINANCE_REPORT_PERIODS = Object.values(FinanceReportPeriod);

export const FINANCE_CHART_HEIGHT = 300;

export const FINANCE_DEAL_FLOW_HEIGHT = 360;

export const FINANCE_REGION_COLUMNS: TxTableColumn[] = [
  { field: 'name', initialWidth: '260px', cardTitle: true },
  { field: 'revenue', align: 'end' },
  { field: 'target', align: 'end' },
  { field: 'attainment', align: 'end' },
  { field: 'deals', align: 'end' },
];

export const FINANCE_EXPORT_FORMATS: TxExportFormat[] = ['excel', 'csv', 'pdf', 'copy'];

export const FINANCE_ATTAINMENT_FORMAT: Intl.NumberFormatOptions = {
  style: 'percent',
  maximumFractionDigits: 0,
};

export const FINANCE_ATTAINMENT_GOOD = 1;

export const FINANCE_ATTAINMENT_CLOSE = 0.9;

export const FINANCE_EXPANDED_KEYS = ['region-northAmerica'];

export const FINANCE_OPENING_COLOR = 'var(--tx-surface-400)';
