import { TasksQuery } from '@moss-api/tasks';
import { TasksMode } from './tasks-mode.enum';

export interface TasksFilters extends TasksQuery {
  mode: TasksMode;
  month: string | null;
  day: string | null;
}
