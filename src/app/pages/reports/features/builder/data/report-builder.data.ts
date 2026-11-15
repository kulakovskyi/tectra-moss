import { TxIconName } from '@tectra-ng/icons';
import { ReportBreakdown, ReportMetric } from '@moss-api/report-builder';
import { ReportBreakdownGroup } from '../types/report-breakdown-group.interface';
import { ReportBuilderFilters } from '../types/report-builder-filters.interface';
import { ReportChartType } from '../types/report-chart-type.enum';
import { ReportScopeRegion } from '../types/report-scope-region.interface';

export const REPORT_BUILDER_INITIAL_FILTERS: ReportBuilderFilters = {
  metric: ReportMetric.Revenue,
  breakdown: ReportBreakdown.Team,
  scope: null,
  from: '2025-12-01',
  to: '2026-11-30',
  chart: ReportChartType.Line,
};

export const REPORT_METRIC_ICONS: Record<ReportMetric, TxIconName> = {
  [ReportMetric.Revenue]: 'dollar',
  [ReportMetric.NewDeals]: 'briefcase',
  [ReportMetric.Meetings]: 'calendar',
  [ReportMetric.Calls]: 'phone',
  [ReportMetric.NewContacts]: 'user-plus',
};

export const REPORT_BREAKDOWN_GROUPS: readonly ReportBreakdownGroup[] = [
  { key: 'people', icon: 'users', breakdowns: [ReportBreakdown.Seller, ReportBreakdown.Team] },
  {
    key: 'customers',
    icon: 'building',
    breakdowns: [ReportBreakdown.Industry, ReportBreakdown.CompanySize],
  },
  { key: 'deals', icon: 'briefcase', breakdowns: [ReportBreakdown.Source, ReportBreakdown.Plan] },
];

export const REPORT_SCOPE_REGIONS: readonly ReportScopeRegion[] = [
  { key: 'northAmerica', countries: ['US', 'CA', 'MX'] },
  { key: 'europe', countries: ['DE', 'GB', 'PL', 'UA', 'FR'] },
  { key: 'asiaPacific', countries: ['JP', 'AU', 'SG', 'IN'] },
];

export const REPORT_CHART_ICONS: Record<ReportChartType, TxIconName> = {
  [ReportChartType.Line]: 'chart-line',
  [ReportChartType.Column]: 'chart-bar',
  [ReportChartType.Pie]: 'chart-pie',
};

export const REPORT_CHART_HEIGHT = 420;

export const REPORT_WEEK_FORMAT: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
};

export const REPORT_DAY_FORMAT: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
};

export const REPORT_COUNT_FORMAT: Intl.NumberFormatOptions = { maximumFractionDigits: 0 };

export const REPORT_SHARE_FORMAT: Intl.NumberFormatOptions = {
  style: 'percent',
  maximumFractionDigits: 0,
};
