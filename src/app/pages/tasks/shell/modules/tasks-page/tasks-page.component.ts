import { ChangeDetectionStrategy, Component, DestroyRef, Injector, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { Task, TaskView } from '@moss-api/tasks';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxConfirmService } from '@tectra-ng/ui/confirm';
import { TxDialogService } from '@tectra-ng/ui/dialog';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTableLazyLoadEvent } from '@tectra-ng/ui/table';
import { TxToastService } from '@tectra-ng/ui/toast';
import { MS_IN_HOUR } from '@tectra-ng/utils/date';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { firstValueFrom } from 'rxjs';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { TASK_DEFAULT_HOUR } from '../../data/tasks.data';
import { TaskDialogComponent } from '../../modals/task-dialog/task-dialog.component';
import { provideTasksPageScope } from '../../providers/transloco.provider';
import { TasksService } from '../../services/tasks.service';
import { TaskCompletion } from '../../types/task-completion.interface';
import { TaskDialogData } from '../../types/task-dialog-data.interface';
import { TasksMode } from '../../types/tasks-mode.enum';
import { TasksDayPlanComponent } from '../tasks-day-plan/tasks-day-plan.component';
import { TasksListComponent } from '../tasks-list/tasks-list.component';
import { TasksMonthComponent } from '../tasks-month/tasks-month.component';
import { TasksNextMeetingComponent } from '../tasks-next-meeting/tasks-next-meeting.component';
import { TasksSkeletonComponent } from '../tasks-skeleton/tasks-skeleton.component';
import { TasksTodayComponent } from '../tasks-today/tasks-today.component';
import { TasksToolbarComponent } from '../tasks-toolbar/tasks-toolbar.component';

@Component({
  selector: 'moss-tasks-page',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    TxPluralFormPipe,
    ErrorMessagePipe,
    TasksDayPlanComponent,
    TasksListComponent,
    TasksMonthComponent,
    TasksNextMeetingComponent,
    TasksSkeletonComponent,
    TasksTodayComponent,
    TasksToolbarComponent,
  ],
  providers: [provideTasksPageScope(), TasksService],
  templateUrl: './tasks-page.component.html',
  styleUrl: './tasks-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksPageComponent {
  private tasksService = inject(TasksService);
  private txDialogService = inject(TxDialogService);
  private txConfirmService = inject(TxConfirmService);
  private txToastService = inject(TxToastService);
  private translocoService = inject(TranslocoService);
  private injector = inject(Injector);
  private destroyRef = inject(DestroyRef);

  protected readonly TasksMode = TasksMode;
  protected readonly filters = this.tasksService.filters;
  protected readonly mode = this.tasksService.mode;
  protected readonly tasks = this.tasksService.tasks;
  protected readonly rows = this.tasksService.rows;
  protected readonly total = this.tasksService.total;
  protected readonly first = this.tasksService.first;
  protected readonly summary = this.tasksService.summary;
  protected readonly nextMeeting = this.tasksService.nextMeeting;
  protected readonly summaryValue = this.tasksService.summaryValue;
  protected readonly nextMeetingValue = this.tasksService.nextMeetingValue;
  protected readonly calendarTaskList = this.tasksService.calendarTaskList;
  protected readonly dayTaskList = this.tasksService.dayTaskList;
  protected readonly selectedTask = this.tasksService.selectedTask;
  protected readonly monthStart = this.tasksService.monthStart;
  protected readonly day = this.tasksService.day;
  protected readonly today = this.tasksService.today;
  protected readonly isEmpty = this.tasksService.isEmpty;
  protected readonly error = this.tasksService.error;
  protected readonly completingId = this.tasksService.completingId;
  protected readonly deletingId = this.tasksService.deletingId;

  reloadTasks(): void {
    this.tasksService.reloadTasks();
  }

  reloadNextMeeting(): void {
    this.tasksService.reloadNextMeeting();
  }

  changePage(event: TxTableLazyLoadEvent): void {
    this.tasksService.changePage(event);
  }

  showAllTasks(): void {
    this.tasksService.updateFilters({ view: null, search: '' });
  }

  showOverdue(): void {
    this.tasksService.updateFilters({ view: TaskView.Overdue, mode: TasksMode.List });
  }

  shiftMonth(months: number): void {
    this.tasksService.shiftMonth(months);
  }

  showCurrentMonth(): void {
    this.tasksService.showCurrentMonth();
  }

  openDay(day: Date): void {
    this.tasksService.openDay(day);
  }

  openTaskDay(task: Task): void {
    this.tasksService.openDay(new Date(task.dueAt), task.id);
  }

  shiftDay(days: number): void {
    this.tasksService.shiftDay(days);
  }

  showToday(): void {
    this.tasksService.openDay(this.today);
  }

  selectTask(id: string): void {
    this.tasksService.selectTask(id);
  }

  openTaskDialog(task: Task | null = null): void {
    const dueAt = this.mode() === TasksMode.Day ? new Date(this.day()) : new Date(this.today);
    dueAt.setHours(TASK_DEFAULT_HOUR);
    const data: TaskDialogData = {
      task,
      dueAt: dueAt.getTime() < Date.now() ? new Date(Date.now() + MS_IN_HOUR) : dueAt,
    };
    this.txDialogService.open(TaskDialogComponent, {
      data,
      size: 'medium',
      injector: this.injector,
    });
  }

  completeTask({ task, done }: TaskCompletion, offerUndo = true): void {
    this.tasksService
      .completeTask(task, done)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((saved) => {
        const key = saved.done ? 'toasts.completed' : 'toasts.reopened';
        this.txToastService.success(this.translate(key, { title: saved.title }), {
          actions: offerUndo
            ? [
                {
                  label: this.translate('actions.undo'),
                  run: () => this.completeTask({ task: saved, done: !saved.done }, false),
                },
              ]
            : [],
        });
      });
  }

  confirmDelete(task: Task): void {
    void this.txConfirmService.dialog({
      title: this.translate('confirmDelete.title', { title: task.title }),
      message: this.translate('confirmDelete.message'),
      severity: 'danger',
      acceptLabel: this.translate('actions.delete'),
      accept: () => firstValueFrom(this.tasksService.deleteTask(task.id)),
    });
  }

  private translate(key: string, params: Record<string, string> = {}): string {
    return this.translocoService.translate(`${MossTranslationScope.TasksPage}.${key}`, params);
  }
}
