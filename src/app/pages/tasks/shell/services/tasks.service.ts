import { Injectable, computed, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { CalendarApiService } from '@moss-api/calendar';
import { isApiError, toListQuery } from '@moss-api/shared/http';
import { Task, TaskDraft, TasksApiService, TaskView } from '@moss-api/tasks';
import { pageToFirst } from '@tectra-ng/ui/paginator';
import { TxTableLazyLoadEvent } from '@tectra-ng/ui/table';
import { TxToastService } from '@tectra-ng/ui/toast';
import { addDays, addMonths, startOfDay, toIsoDay } from '@tectra-ng/utils/date';
import { isSameValue, txFilterState } from '@tectra-ng/utils/filter-state';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { TASK_MONTH_EDGE_DAYS, TASKS_INITIAL_FILTERS } from '../data/tasks.data';
import { TASKS_SCOPE } from '../data/tasks-scope.data';
import { parseIsoDay } from '../functions/parse-iso-day';
import { taskBucket } from '../functions/task-bucket';
import { toTasksQuery } from '../functions/to-tasks-query';
import { TasksFilters } from '../types/tasks-filters.interface';
import { TaskRow } from '../types/task-row.interface';
import { TasksMode } from '../types/tasks-mode.enum';

@Injectable()
export class TasksService {
  private tasksApiService = inject(TasksApiService);
  private calendarApiService = inject(CalendarApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private createdToast = translateSignal('toasts.created', {}, TASKS_SCOPE);
  private savedToast = translateSignal('toasts.saved', {}, TASKS_SCOPE);
  private deletedToast = translateSignal('toasts.deleted', {}, TASKS_SCOPE);

  readonly today = startOfDay(Date.now());

  readonly filters = txFilterState({
    key: 'moss.tasks.filters',
    initial: TASKS_INITIAL_FILTERS,
    url: true,
  });

  readonly mode = computed(() => this.filters.value().mode);
  readonly monthStart = computed(() => {
    const month = this.filters.value().month;
    return month
      ? parseIsoDay(`${month}-01`)
      : new Date(this.today.getFullYear(), this.today.getMonth(), 1);
  });
  readonly day = computed(() => {
    const day = this.filters.value().day;
    return day ? parseIsoDay(day) : this.today;
  });

  private readonly listQuery = computed(() => toTasksQuery(this.filters.value()), {
    equal: isSameValue,
  });

  readonly tasks = rxResource({
    params: () => this.listQuery(),
    stream: ({ params }) => this.tasksApiService.listTasks(params),
  });

  readonly calendarTasks = rxResource({
    params: () => {
      if (this.mode() !== TasksMode.Month) {
        return undefined;
      }
      const start = this.monthStart();
      return {
        from: toIsoDay(addDays(start, -TASK_MONTH_EDGE_DAYS)),
        to: toIsoDay(addDays(addMonths(start, 1), TASK_MONTH_EDGE_DAYS)),
        view: this.filters.value().view,
        search: this.filters.value().search,
      };
    },
    stream: ({ params }) => this.tasksApiService.listTasksInRange(params),
  });

  readonly dayTasks = rxResource({
    params: () => {
      if (this.mode() !== TasksMode.Day) {
        return undefined;
      }
      const day = toIsoDay(this.day());
      return { from: day, to: day, view: null, search: '' };
    },
    stream: ({ params }) => this.tasksApiService.listTasksInRange(params),
  });

  readonly summary = rxResource({
    stream: () => this.tasksApiService.getTasksSummary(),
  });

  readonly nextMeeting = rxResource({
    stream: () => this.calendarApiService.getNextMeeting(),
  });

  readonly relations = rxResource({
    stream: () => this.tasksApiService.listTaskRelations(),
  });

  readonly taskPage = computed(() => (this.tasks.hasValue() ? this.tasks.value() : undefined));
  readonly calendarTaskList = computed(() =>
    this.calendarTasks.hasValue() ? this.calendarTasks.value() : [],
  );
  readonly dayTaskList = computed(() => (this.dayTasks.hasValue() ? this.dayTasks.value() : []));
  readonly summaryValue = computed(() =>
    this.summary.hasValue() ? this.summary.value() : undefined,
  );
  readonly nextMeetingValue = computed(() =>
    this.nextMeeting.hasValue() ? this.nextMeeting.value() : null,
  );
  readonly relationList = computed(() => (this.relations.hasValue() ? this.relations.value() : []));

  readonly rows = computed<TaskRow[]>(() =>
    (this.taskPage()?.items ?? []).map((task) => ({
      ...task,
      bucket: taskBucket(task, Date.now()),
    })),
  );
  readonly total = computed(() => this.taskPage()?.total ?? 0);
  readonly first = computed(() =>
    pageToFirst(this.filters.value().page - 1, this.filters.value().limit),
  );
  readonly isEmpty = computed(
    () =>
      !!this.taskPage() &&
      !this.taskPage()?.total &&
      !this.listQuery().view &&
      !this.listQuery().search,
  );
  readonly error = computed(
    () =>
      this.tasks.error() ??
      this.summary.error() ??
      this.calendarTasks.error() ??
      this.dayTasks.error(),
  );

  private readonly selectedTaskId = signal<string | null>(null);
  readonly selectedTask = computed(() => {
    const tasks = this.dayTaskList();
    return (
      tasks.find((task) => task.id === this.selectedTaskId()) ??
      tasks.find((task) => !task.done) ??
      tasks[0] ??
      null
    );
  });

  readonly isSaving = signal(false);
  readonly completingId = signal<string | null>(null);
  readonly deletingId = signal<string | null>(null);
  readonly fieldErrors = signal<Record<string, string>>({});

  updateFilters(patch: Partial<TasksFilters>): void {
    this.filters.patch({ ...patch, page: 1 });
  }

  changePage(event: TxTableLazyLoadEvent): void {
    const { page, limit } = toListQuery(event);
    this.filters.patch({ page, limit });
  }

  changeView(view: TaskView | null): void {
    this.updateFilters({ view });
  }

  changeSearch(search: string): void {
    this.updateFilters({ search });
  }

  changeMode(mode: TasksMode): void {
    this.filters.patch({ mode });
  }

  shiftMonth(months: number): void {
    this.filters.patch({ month: toIsoDay(addMonths(this.monthStart(), months)).slice(0, 7) });
  }

  showCurrentMonth(): void {
    this.filters.patch({ month: null });
  }

  openDay(day: Date, taskId: string | null = null): void {
    this.selectedTaskId.set(taskId);
    this.filters.patch({
      mode: TasksMode.Day,
      day: toIsoDay(day) === toIsoDay(this.today) ? null : toIsoDay(day),
    });
  }

  shiftDay(days: number): void {
    this.openDay(addDays(this.day(), days));
  }

  selectTask(id: string): void {
    this.selectedTaskId.set(id);
  }

  reloadTasks(): void {
    this.tasks.reload();
    this.summary.reload();
    this.calendarTasks.reload();
    this.dayTasks.reload();
  }

  reloadNextMeeting(): void {
    this.nextMeeting.reload();
  }

  clearFieldErrors(): void {
    this.fieldErrors.set({});
  }

  saveTask(draft: TaskDraft, id?: string): Observable<Task> {
    this.isSaving.set(true);
    this.fieldErrors.set({});
    const request = id
      ? this.tasksApiService.updateTask(id, draft)
      : this.tasksApiService.createTask(draft);
    return request.pipe(
      tap((task) => {
        this.txToastService.success(id ? this.savedToast() : this.createdToast());
        this.selectedTaskId.set(task.id);
        this.reloadTasks();
      }),
      catchError((error: unknown) => {
        if (isApiError(error)) {
          this.fieldErrors.set(error.fieldErrors);
        }
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSaving.set(false)),
    );
  }

  completeTask(task: Task, done: boolean): Observable<Task> {
    this.completingId.set(task.id);
    return this.tasksApiService.completeTask(task.id, done).pipe(
      tap(() => this.reloadTasks()),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.completingId.set(null)),
    );
  }

  deleteTask(id: string): Observable<void> {
    this.deletingId.set(id);
    return this.tasksApiService.deleteTask(id).pipe(
      tap(() => {
        this.txToastService.success(this.deletedToast());
        this.reloadTasks();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.deletingId.set(null)),
    );
  }
}
