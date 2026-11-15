import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
  output,
} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { Task, TaskRelationKind } from '@moss-api/tasks';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCheckbox } from '@tectra-ng/ui/checkbox';
import { TxHighlightText } from '@tectra-ng/ui/highlight-text';
import { TxPill } from '@tectra-ng/ui/pill';
import {
  TxTable,
  TxTableAction,
  TxTableActions,
  TxTableActionsTemplate,
  TxTableCell,
  TxTableColumn,
  TxTableEmpty,
  TxTableGroupHeader,
  TxTableLazyLoadEvent,
} from '@tectra-ng/ui/table';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDatePipe } from '@tectra-ng/utils/date';
import {
  TASK_DUE_FORMAT,
  TASK_PRIORITY_TONES,
  TASK_RELATION_ICONS,
  TASKS_COLUMNS,
} from '../../data/tasks.data';
import { TASKS_SCOPE } from '../../data/tasks-scope.data';
import { TaskBucket } from '../../types/task-bucket.enum';
import { TaskCompletion } from '../../types/task-completion.interface';
import { TaskRow } from '../../types/task-row.interface';

@Component({
  selector: 'moss-tasks-list',
  imports: [
    FormsModule,
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxIcon,
    TxButton,
    TxCheckbox,
    TxHighlightText,
    TxPill,
    TxTable,
    TxTableAction,
    TxTableActions,
    TxTableActionsTemplate,
    TxTableCell,
    TxTableEmpty,
    TxTableGroupHeader,
    TxTooltip,
    TxDatePipe,
  ],
  templateUrl: './tasks-list.component.html',
  styleUrl: './tasks-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksListComponent {
  private columnHeaders = translateObjectSignal('columns', {}, TASKS_SCOPE);

  readonly rows = input.required<TaskRow[]>();
  readonly total = input.required<number>();
  readonly first = input.required<number>();
  readonly limit = input.required<number>();
  readonly search = input.required<string>();
  readonly filtered = input(false, { transform: booleanAttribute });
  readonly loading = input(false, { transform: booleanAttribute });
  readonly completingId = input<string | null>(null);
  readonly deletingId = input<string | null>(null);

  readonly pageChanged = output<TxTableLazyLoadEvent>();
  readonly completed = output<TaskCompletion>();
  readonly edited = output<Task>();
  readonly deleted = output<Task>();
  readonly allShown = output<void>();

  protected readonly TaskBucket = TaskBucket;
  protected readonly TaskRelationKind = TaskRelationKind;
  protected readonly priorityTones = TASK_PRIORITY_TONES;
  protected readonly relationIcons = TASK_RELATION_ICONS;
  protected readonly dueFormat = TASK_DUE_FORMAT;
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return TASKS_COLUMNS.map((column) => ({ ...column, header: headers?.[column.field] ?? '' }));
  });

  completeTask(task: Task, done: boolean): void {
    this.completed.emit({ task, done });
  }
}
