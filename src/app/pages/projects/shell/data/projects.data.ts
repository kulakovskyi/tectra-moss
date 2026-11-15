import { TxGanttLayout } from '@tectra-ng/charts/gantt';
import { TxIconName } from '@tectra-ng/icons';
import { TxPillTone } from '@tectra-ng/ui/pill';
import { TxProgressBarSeverity } from '@tectra-ng/ui/progress-bar';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { ProjectHealth } from '@moss-api/projects';
import { ProjectsColumn } from '../types/projects-column.enum';
import { ProjectsFilters } from '../types/projects-filters.interface';

export const PROJECTS_INITIAL_FILTERS: ProjectsFilters = {
  health: null,
  layout: 'tasks',
  zoom: 'week',
};

export const PROJECTS_ALL_HEALTH = 'all';

export const PROJECTS_HEALTH_TONES: Record<ProjectHealth, TxPillTone> = {
  [ProjectHealth.OnTrack]: 'success',
  [ProjectHealth.AtRisk]: 'warn',
};

export const PROJECTS_HEALTH_PROGRESS: Record<ProjectHealth, TxProgressBarSeverity> = {
  [ProjectHealth.OnTrack]: 'primary',
  [ProjectHealth.AtRisk]: 'warn',
};

export const PROJECTS_HEALTH_ICONS: Record<ProjectHealth, TxIconName> = {
  [ProjectHealth.OnTrack]: 'check-circle',
  [ProjectHealth.AtRisk]: 'exclamation-triangle',
};

export const PROJECTS_LAYOUTS: readonly TxGanttLayout[] = ['tasks', 'timeline'];

export const PROJECTS_LAYOUT_ICONS: Record<TxGanttLayout, TxIconName> = {
  tasks: 'list',
  timeline: 'align-left',
};

export const PROJECTS_COLUMNS: readonly TxTableColumn[] = [
  { field: ProjectsColumn.Customer, cardTitle: true, minWidth: '11rem' },
  { field: ProjectsColumn.Owner, minWidth: '10rem' },
  { field: ProjectsColumn.Progress, minWidth: '9rem' },
  { field: ProjectsColumn.GoLive, minWidth: '7rem' },
  { field: ProjectsColumn.Health, minWidth: '7rem' },
];

export const PROJECTS_GANTT_MAX_HEIGHT = '30rem';

export const PROJECTS_SKELETON_TILES = [1, 2, 3, 4];

export const PROJECTS_DAY_FORMAT: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };

export const PROJECTS_DATE_ZONE = 'UTC';
