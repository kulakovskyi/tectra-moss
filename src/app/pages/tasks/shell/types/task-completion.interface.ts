import { Task } from '@moss-api/tasks';

export interface TaskCompletion {
  task: Task;
  done: boolean;
}
