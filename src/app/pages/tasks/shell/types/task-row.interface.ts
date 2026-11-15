import { Task } from '@moss-api/tasks';
import { TaskBucket } from './task-bucket.enum';

export interface TaskRow extends Task {
  bucket: TaskBucket;
}
