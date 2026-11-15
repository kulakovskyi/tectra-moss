import { Task } from '@moss-api/tasks';
import { MS_IN_DAY, startOfDay } from '@tectra-ng/utils/date';
import { TaskBucket } from '../types/task-bucket.enum';

export function taskBucket(task: Task, now: number): TaskBucket {
  if (task.done) {
    return TaskBucket.Done;
  }
  const today = startOfDay(now).getTime();
  const due = Date.parse(task.dueAt);
  return due < today
    ? TaskBucket.Overdue
    : due < today + MS_IN_DAY
      ? TaskBucket.Today
      : TaskBucket.Upcoming;
}
