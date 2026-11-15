import { ListQuery } from '@moss-api/shared/http';
import { TaskPriority } from './task-priority.enum';
import { TaskRelationKind } from './task-relation-kind.enum';
import { TaskView } from './task-view.enum';

export interface TaskRelation {
  id: string;
  kind: TaskRelationKind;
  name: string;
}

export interface Task {
  id: string;
  title: string;
  dueAt: string;
  priority: TaskPriority;
  done: boolean;
  completedAt: string | null;
  relation: TaskRelation | null;
  notes: string;
  createdAt: string;
}

export interface TaskDraft {
  title: string;
  dueAt: string;
  priority: TaskPriority;
  relationId: string | null;
  notes: string;
}

export interface TasksQuery extends ListQuery {
  view: TaskView | null;
}

export interface TasksRangeQuery {
  from: string;
  to: string;
  view: TaskView | null;
  search: string;
}

export interface TasksSummary {
  open: number;
  overdue: number;
  dueToday: number;
  doneToday: number;
}
