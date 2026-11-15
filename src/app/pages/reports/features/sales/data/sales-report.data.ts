import { SalesReportPeriod, SalesReportQuery } from '@moss-api/sales-report';

export const SALES_REPORT_INITIAL_FILTERS: SalesReportQuery = {
  period: SalesReportPeriod.Year,
};

export const SALES_REPORT_PERIODS: readonly SalesReportPeriod[] = [
  SalesReportPeriod.Quarter,
  SalesReportPeriod.Year,
];

export const SALES_PLAN_CHART_HEIGHT = 360;

export const SALES_CHART_HEIGHT = 280;

export const SALES_DEALS_AXIS_STEP = 5;

export const SALES_WEEK_LABEL_FORMAT: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
};

export const SALES_BRIDGE_LABEL_FORMAT: Intl.DateTimeFormatOptions = {
  month: 'short',
  year: 'numeric',
  timeZone: 'UTC',
};

export const SALES_BRIDGE_TITLE_FORMAT: Intl.DateTimeFormatOptions = {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC',
};

export const SALES_BRIDGE_START_COLOR = 'var(--tx-chart-waterfall-total-color)';
