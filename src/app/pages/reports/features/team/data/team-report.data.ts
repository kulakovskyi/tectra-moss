import { TectraChartTokens, TectraDeepPartial } from '@tectra-ng/themes';
import { TeamReportPeriod } from '@moss-api/team-report';
import { TeamActivityBand } from '../types/team-activity-band.interface';
import { TeamReportFilters } from '../types/team-report-filters.interface';

export const TEAM_REPORT_INITIAL_FILTERS: TeamReportFilters = {
  period: TeamReportPeriod.Quarter,
};

export const TEAM_REPORT_PERIODS = Object.values(TeamReportPeriod);

export const TEAM_CHART_HEIGHT = 300;

export const TEAM_RANKING_HEIGHT = 340;

export const TEAM_SKILL_MAX = 100;

export const TEAM_ACTIVITY_BANDS: TeamActivityBand[] = [
  { key: 'morning', hours: [8, 9, 10, 11] },
  { key: 'midday', hours: [12, 13, 14, 15] },
  { key: 'evening', hours: [16, 17, 18, 19] },
];

export const TEAM_ACTIVITY_FIRST_MONDAY = Date.UTC(2026, 10, 9);

export const TEAM_ACTIVITY_WEEKDAYS = [1, 2, 3, 4, 5, 6, 7];

export const TEAM_ACTIVITY_LEVELS = 4;

export const TEAM_ACTIVITY_DT: TectraDeepPartial<TectraChartTokens> = {
  heatmap: {
    leadWidth: '3.5rem',
    cellSize: '1.75rem',
    columnsMinWidth: '1.75rem',
    columnGap: '0.25rem',
    groupGap: '0.75rem',
    columnFontSize: '0.75rem',
    groupLabelFontSize: '0.75rem',
  },
};

export const TEAM_PREVIOUS_COLOR = 'var(--tx-surface-400)';
