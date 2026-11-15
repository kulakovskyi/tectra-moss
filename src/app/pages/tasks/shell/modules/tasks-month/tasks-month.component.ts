import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { Task } from '@moss-api/tasks';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import {
  TxMonthCalendar,
  TxMonthCalendarEvent,
  TxMonthCalendarLabels,
} from '@tectra-ng/ui/month-calendar';
import { TxDatePipe, toIsoDay } from '@tectra-ng/utils/date';
import { TASK_MONTH_FORMAT, TASK_PRIORITY_EVENT_TONES } from '../../data/tasks.data';
import { TASKS_SCOPE } from '../../data/tasks-scope.data';

@Component({
  selector: 'moss-tasks-month',
  imports: [TranslocoDirective, TxButton, TxCard, TxMonthCalendar, TxDatePipe],
  templateUrl: './tasks-month.component.html',
  styleUrl: './tasks-month.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksMonthComponent {
  private texts = translateObjectSignal('month', {}, TASKS_SCOPE);

  readonly month = input.required<Date>();
  readonly today = input.required<Date>();
  readonly tasks = input.required<Task[]>();

  readonly monthShifted = output<number>();
  readonly currentMonth = output<void>();
  readonly dayOpened = output<Date>();
  readonly taskOpened = output<Task>();

  protected readonly monthFormat = TASK_MONTH_FORMAT;
  protected readonly events = computed<TxMonthCalendarEvent[]>(() =>
    this.tasks().map((task) => ({
      id: task.id,
      start: toIsoDay(task.dueAt),
      title: task.title,
      tone: task.done ? 'neutral' : TASK_PRIORITY_EVENT_TONES[task.priority],
    })),
  );
  protected readonly labels = computed<Partial<TxMonthCalendarLabels>>(() => {
    const texts = this.texts();
    return { more: texts?.['more'], region: texts?.['region'] };
  });
  protected readonly isCurrentMonth = computed(
    () =>
      this.month().getFullYear() === this.today().getFullYear() &&
      this.month().getMonth() === this.today().getMonth(),
  );

  openTask(event: TxMonthCalendarEvent): void {
    const task = this.tasks().find((item) => item.id === event.id);
    if (task) {
      this.taskOpened.emit(task);
    }
  }
}
