import { TaskPriority, TaskRelationKind, TaskView } from '@moss-api/tasks';
import { TectraAnalogClockTokens, TectraDeepPartial } from '@tectra-ng/themes';
import { TxIconName } from '@tectra-ng/icons';
import { TxMonthCalendarTone } from '@tectra-ng/ui/month-calendar';
import { TxPillTone } from '@tectra-ng/ui/pill';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { MS_IN_MINUTE } from '@tectra-ng/utils/date';
import { TasksColumn } from '../types/tasks-column.enum';
import { TasksFilters } from '../types/tasks-filters.interface';
import { TasksMode } from '../types/tasks-mode.enum';

export const TASKS_INITIAL_FILTERS: TasksFilters = {
  page: 1,
  limit: 10,
  sortField: 'dueAt',
  sortOrder: 'asc',
  search: '',
  view: null,
  mode: TasksMode.List,
  month: null,
  day: null,
};

export const TASK_VIEWS: readonly TaskView[] = Object.values(TaskView);

export const TASK_DEFAULT_PINNED: readonly string[] = [
  TaskView.Today,
  TaskView.Overdue,
  TaskView.Week,
  TaskView.HighPriority,
];

export const TASKS_PINNED_STATE_KEY = 'moss.tasks.pinned';

export const TASKS_MODES: readonly TasksMode[] = Object.values(TasksMode);

export const TASKS_MODE_ICONS: Record<TasksMode, TxIconName> = {
  [TasksMode.List]: 'list',
  [TasksMode.Month]: 'calendar',
  [TasksMode.Day]: 'clock',
};

export const TASK_PRIORITIES: readonly TaskPriority[] = Object.values(TaskPriority);

export const TASK_PRIORITY_TONES: Record<TaskPriority, TxPillTone> = {
  [TaskPriority.High]: 'danger',
  [TaskPriority.Medium]: 'warn',
  [TaskPriority.Low]: 'neutral',
};

export const TASK_PRIORITY_EVENT_TONES: Record<TaskPriority, TxMonthCalendarTone> = {
  [TaskPriority.High]: 'danger',
  [TaskPriority.Medium]: 'warn',
  [TaskPriority.Low]: 'info',
};

export const TASK_RELATION_ICONS: Record<TaskRelationKind, TxIconName> = {
  [TaskRelationKind.Contact]: 'user',
  [TaskRelationKind.Deal]: 'briefcase',
};

export const TASKS_COLUMNS: readonly TxTableColumn[] = [
  { field: TasksColumn.Done, width: '4.5rem' },
  { field: TasksColumn.Title, cardTitle: true, width: '15rem', minWidth: '14rem' },
  { field: TasksColumn.Relation, width: '11rem', minWidth: '10rem' },
  { field: TasksColumn.DueAt, width: '10rem', minWidth: '10rem' },
  { field: TasksColumn.Priority, width: '7.5rem', minWidth: '7.5rem' },
];

export const TASKS_SKELETON_ROWS = 6;

export const TASK_DAY_FORMAT: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
};

export const TASK_MONTH_FORMAT: Intl.DateTimeFormatOptions = { month: 'long', year: 'numeric' };

export const TASK_DUE_FORMAT: Intl.DateTimeFormatOptions = {
  day: 'numeric',
  month: 'short',
  hour: 'numeric',
  minute: '2-digit',
};

export const TASK_TIME_FORMAT: Intl.DateTimeFormatOptions = { hour: 'numeric', minute: '2-digit' };

export const TASK_MEETING_ENDING_SOON = 15 * MS_IN_MINUTE;

export const TASK_TITLE_MAX_LENGTH = 140;

export const TASK_NOTES_MAX_LENGTH = 500;

export const TASK_DEFAULT_HOUR = 17;

export const TASK_MONTH_EDGE_DAYS = 7;

export const TASK_DAY_PLAN_SIZES: readonly number[] = [45, 55];

export const TASK_DAY_PLAN_MIN_SIZES: readonly number[] = [30, 35];

export const TASK_CLOCK_TOKENS: TectraDeepPartial<TectraAnalogClockTokens> = {
  root: { size: '7rem' },
};
