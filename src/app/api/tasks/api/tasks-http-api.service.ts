import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { TasksApiService } from './tasks-api.service';
import {
  Task,
  TaskDraft,
  TaskRelation,
  TasksQuery,
  TasksRangeQuery,
  TasksSummary,
} from '../dto/task.dto';

@Injectable({ providedIn: 'root' })
export class TasksHttpApiService extends TasksApiService {
  private httpClient = inject(HttpClient);
  private route = 'tasks';

  listTasks(query: TasksQuery): Observable<ListPage<Task>> {
    return this.httpClient
      .get<ListPage<Task>>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  listTasksInRange(query: TasksRangeQuery): Observable<Task[]> {
    return this.httpClient
      .get<Task[]>(`${this.route}/range`, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  getTasksSummary(): Observable<TasksSummary> {
    return this.httpClient.get<TasksSummary>(`${this.route}/summary`).pipe(retryHttpReads());
  }

  listTaskRelations(): Observable<TaskRelation[]> {
    return this.httpClient.get<TaskRelation[]>(`${this.route}/relations`).pipe(retryHttpReads());
  }

  createTask(draft: TaskDraft): Observable<Task> {
    return this.httpClient.post<Task>(this.route, draft);
  }

  updateTask(id: string, draft: TaskDraft): Observable<Task> {
    return this.httpClient.put<Task>(`${this.route}/${id}`, draft);
  }

  completeTask(id: string, done: boolean): Observable<Task> {
    return this.httpClient.patch<Task>(`${this.route}/${id}/complete`, { done });
  }

  deleteTask(id: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.route}/${id}`);
  }
}
