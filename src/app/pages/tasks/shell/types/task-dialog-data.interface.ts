import { Task } from '@moss-api/tasks';

export interface TaskDialogData {
  task: Task | null;
  dueAt: Date;
}
