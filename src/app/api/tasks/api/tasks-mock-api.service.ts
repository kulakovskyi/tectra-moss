import { Injectable, inject, signal } from '@angular/core';
import { MS_IN_DAY, addDays, startOfDay, startOfWeek } from '@tectra-ng/utils/date';
import { Observable } from 'rxjs';
import {
  ListPage,
  MockBackendService,
  mockListPage,
  notFoundError,
  validationError,
} from '@moss-api/shared/http';
import { TasksApiService } from './tasks-api.service';
import { TASK_RELATIONS, createTasksFixtures } from '../data/tasks-fixtures.data';
import {
  Task,
  TaskDraft,
  TaskRelation,
  TasksQuery,
  TasksRangeQuery,
  TasksSummary,
} from '../dto/task.dto';
import { TaskPriority } from '../dto/task-priority.enum';
import { TaskView } from '../dto/task-view.enum';

@Injectable({ providedIn: 'root' })
export class TasksMockApiService extends TasksApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly tasks = signal<Task[]>(createTasksFixtures(Date.now()));

  listTasks(query: TasksQuery): Observable<ListPage<Task>> {
    return this.mockBackendService.respond(() =>
      mockListPage(this.visibleTasks(), query, {
        searchIn: ['title', 'notes'],
        filter: (task) => this.matchesView(task, query.view),
        sortValue: (task, field) =>
          field === 'dueAt'
            ? `${Number(task.done)}-${task.dueAt}`
            : task[field as keyof Task]?.toString(),
      }),
    );
  }

  listTasksInRange(query: TasksRangeQuery): Observable<Task[]> {
    return this.mockBackendService.respond(() => {
      const from = startOfDay(query.from).getTime();
      const to = startOfDay(query.to).getTime() + MS_IN_DAY;
      const search = query.search.trim().toLowerCase();
      return this.visibleTasks()
        .filter((task) => {
          const due = Date.parse(task.dueAt);
          return (
            due >= from &&
            due < to &&
            this.matchesView(task, query.view) &&
            (!search || task.title.toLowerCase().includes(search))
          );
        })
        .sort((a, b) => a.dueAt.localeCompare(b.dueAt));
    });
  }

  getTasksSummary(): Observable<TasksSummary> {
    return this.mockBackendService.respond(() => {
      const tasks = this.visibleTasks();
      const open = tasks.filter((task) => !task.done);
      const dueToday = tasks.filter((task) => this.matchesView(task, TaskView.Today));
      return {
        open: open.length,
        overdue: open.filter((task) => this.matchesView(task, TaskView.Overdue)).length,
        dueToday: dueToday.length,
        doneToday: dueToday.filter((task) => task.done).length,
      };
    });
  }

  listTaskRelations(): Observable<TaskRelation[]> {
    return this.mockBackendService.respond(() => [...TASK_RELATIONS]);
  }

  createTask(draft: TaskDraft): Observable<Task> {
    return this.mockBackendService.respond(() => {
      const task: Task = {
        ...this.toTaskFields(draft),
        id: this.mockBackendService.nextId('task'),
        done: false,
        completedAt: null,
        createdAt: this.mockBackendService.now(),
      };
      this.tasks.update((tasks) => [task, ...tasks]);
      return task;
    });
  }

  updateTask(id: string, draft: TaskDraft): Observable<Task> {
    return this.mockBackendService.respond(() => {
      const task: Task = { ...this.findTask(id), ...this.toTaskFields(draft) };
      this.replaceTask(task);
      return task;
    });
  }

  completeTask(id: string, done: boolean): Observable<Task> {
    return this.mockBackendService.respond(() => {
      const task: Task = {
        ...this.findTask(id),
        done,
        completedAt: done ? this.mockBackendService.now() : null,
      };
      this.replaceTask(task);
      return task;
    });
  }

  deleteTask(id: string): Observable<void> {
    return this.mockBackendService.respond(() => {
      this.findTask(id);
      this.tasks.update((tasks) => tasks.filter((task) => task.id !== id));
    });
  }

  private visibleTasks(): readonly Task[] {
    return this.mockBackendService.visibleRows(this.tasks());
  }

  private matchesView(task: Task, view: TaskView | null): boolean {
    const due = Date.parse(task.dueAt);
    const today = startOfDay(Date.now()).getTime();
    switch (view) {
      case TaskView.Today:
        return due >= today && due < today + MS_IN_DAY;
      case TaskView.Overdue:
        return !task.done && due < today;
      case TaskView.Week: {
        const weekStart = startOfWeek(today, 1).getTime();
        return due >= weekStart && due < addDays(weekStart, 7).getTime();
      }
      case TaskView.HighPriority:
        return !task.done && task.priority === TaskPriority.High;
      case TaskView.Completed:
        return task.done;
      default:
        return true;
    }
  }

  private findTask(id: string): Task {
    const task = this.tasks().find((item) => item.id === id);
    if (!task) {
      throw notFoundError();
    }
    return task;
  }

  private replaceTask(task: Task): void {
    this.tasks.update((tasks) => tasks.map((item) => (item.id === task.id ? task : item)));
  }

  private toTaskFields(
    draft: TaskDraft,
  ): Pick<Task, 'title' | 'dueAt' | 'priority' | 'relation' | 'notes'> {
    const title = draft.title.trim();
    if (!title) {
      throw validationError({ title: 'required' });
    }
    if (Number.isNaN(Date.parse(draft.dueAt))) {
      throw validationError({ dueAt: 'invalid' });
    }
    const relation = draft.relationId
      ? TASK_RELATIONS.find((item) => item.id === draft.relationId)
      : null;
    if (relation === undefined) {
      throw validationError({ relationId: 'unknown' });
    }
    return {
      title,
      dueAt: draft.dueAt,
      priority: draft.priority,
      relation,
      notes: draft.notes.trim(),
    };
  }
}
