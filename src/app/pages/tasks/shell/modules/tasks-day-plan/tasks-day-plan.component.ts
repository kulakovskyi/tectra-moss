import { ChangeDetectionStrategy, Component, computed, inject, input, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { Task, TaskRelationKind } from '@moss-api/tasks';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxIcon } from '@tectra-ng/icons';
import { TxAnalogClock } from '@tectra-ng/ui/analog-clock';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxListbox } from '@tectra-ng/ui/listbox';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxSelectOptionTemplate } from '@tectra-ng/ui/select';
import { TxSplitter, TxSplitterPanel } from '@tectra-ng/ui/splitter';
import { TxBreakpoints } from '@tectra-ng/utils/breakpoint';
import { TxDatePipe, isSameDay } from '@tectra-ng/utils/date';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import {
  TASK_CLOCK_TOKENS,
  TASK_DAY_FORMAT,
  TASK_DAY_PLAN_MIN_SIZES,
  TASK_DAY_PLAN_SIZES,
  TASK_PRIORITY_TONES,
  TASK_RELATION_ICONS,
  TASK_TIME_FORMAT,
} from '../../data/tasks.data';
import { TaskCompletion } from '../../types/task-completion.interface';

@Component({
  selector: 'moss-tasks-day-plan',
  imports: [
    FormsModule,
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxIcon,
    TxAnalogClock,
    TxButton,
    TxCard,
    TxListbox,
    TxPill,
    TxSelectOptionTemplate,
    TxSplitter,
    TxSplitterPanel,
    TxDatePipe,
    TxPluralFormPipe,
    TxRelativeTimePipe,
  ],
  templateUrl: './tasks-day-plan.component.html',
  styleUrl: './tasks-day-plan.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksDayPlanComponent {
  private txBreakpoints = inject(TxBreakpoints);

  readonly day = input.required<Date>();
  readonly today = input.required<Date>();
  readonly tasks = input.required<Task[]>();
  readonly selected = input.required<Task | null>();
  readonly completingId = input<string | null>(null);
  readonly deletingId = input<string | null>(null);

  readonly dayShifted = output<number>();
  readonly todayShown = output<void>();
  readonly selectedChange = output<string>();
  readonly completed = output<TaskCompletion>();
  readonly edited = output<Task>();
  readonly deleted = output<Task>();
  readonly added = output<void>();

  protected readonly TaskRelationKind = TaskRelationKind;
  protected readonly clockTokens = TASK_CLOCK_TOKENS;
  protected readonly dayFormat = TASK_DAY_FORMAT;
  protected readonly timeFormat = TASK_TIME_FORMAT;
  protected readonly priorityTones = TASK_PRIORITY_TONES;
  protected readonly relationIcons = TASK_RELATION_ICONS;
  protected readonly panelSizes = TASK_DAY_PLAN_SIZES;
  protected readonly minSizes = TASK_DAY_PLAN_MIN_SIZES;
  protected readonly layout = computed(() =>
    this.txBreakpoints.isTablet() ? 'vertical' : 'horizontal',
  );
  protected readonly selectedDueAt = computed(() => {
    const task = this.selected();
    return task ? Date.parse(task.dueAt) : null;
  });
  protected readonly isToday = computed(() => isSameDay(this.day(), this.today()));

  selectTask(value: unknown): void {
    const task = this.tasks().find((item) => item.id === value);
    if (task) {
      this.selectedChange.emit(task.id);
    }
  }
}
