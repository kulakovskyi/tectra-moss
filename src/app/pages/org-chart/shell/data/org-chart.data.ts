import { TxOrgChartMinimapTone } from '@tectra-ng/charts/org-chart';
import { TectraChartTokens, TectraDeepPartial } from '@tectra-ng/themes';
import { SalesRegion, SalesRole } from '@moss-api/org-chart';
import { OrgChartFilters } from '../types/org-chart-filters.interface';

export const ORG_CHART_INITIAL_FILTERS: OrgChartFilters = { region: null };

export const ORG_CHART_ALL_REGIONS = 'all';

export const ORG_CHART_REGIONS: readonly SalesRegion[] = [
  SalesRegion.NorthAmerica,
  SalesRegion.Europe,
  SalesRegion.AsiaPacific,
];

export const ORG_CHART_MINIMAP_TONES: Record<SalesRole, TxOrgChartMinimapTone> = {
  [SalesRole.VpSales]: 'primary',
  [SalesRole.RegionalHead]: 'accent',
  [SalesRole.TeamLead]: 'default',
  [SalesRole.AccountExecutive]: 'muted',
  [SalesRole.SalesDevelopment]: 'muted',
};

export const ORG_CHART_FOLDED_ROLES: readonly SalesRole[] = [SalesRole.TeamLead];

export const ORG_CHART_QUOTA_GOOD = 100;

export const ORG_CHART_QUOTA_LOW = 90;

export const ORG_CHART_HEIGHT = '36rem';

export const ORG_CHART_TOKENS: TectraDeepPartial<TectraChartTokens> = {
  orgChart: { cardWidth: '232px' },
};

export const ORG_CHART_QUOTA_FORMAT: Intl.NumberFormatOptions = {
  style: 'percent',
  maximumFractionDigits: 0,
};

export const ORG_CHART_SKELETON_TILES = [1, 2, 3, 4];
