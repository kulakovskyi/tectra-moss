import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import {
  Task,
  TaskDraft,
  TaskRelation,
  TasksQuery,
  TasksRangeQuery,
  TasksSummary,
} from '../dto/task.dto';

export abstract class TasksApiService {
  abstract listTasks(query: TasksQuery): Observable<ListPage<Task>>;
  abstract listTasksInRange(query: TasksRangeQuery): Observable<Task[]>;
  abstract getTasksSummary(): Observable<TasksSummary>;
  abstract listTaskRelations(): Observable<TaskRelation[]>;
  abstract createTask(draft: TaskDraft): Observable<Task>;
  abstract updateTask(id: string, draft: TaskDraft): Observable<Task>;
  abstract completeTask(id: string, done: boolean): Observable<Task>;
  abstract deleteTask(id: string): Observable<void>;
}
