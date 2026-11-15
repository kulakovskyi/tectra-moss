import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TaskPriority, TaskRelationKind } from '@moss-api/tasks';
import { TxButton } from '@tectra-ng/ui/button';
import { TxDatePicker } from '@tectra-ng/ui/datepicker';
import {
  TxDialogClose,
  TxDialogContent,
  TxDialogFooter,
  TxDialogHeader,
  injectDialogData,
  injectDialogRef,
} from '@tectra-ng/ui/dialog';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTextarea } from '@tectra-ng/ui/textarea';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import {
  TASK_NOTES_MAX_LENGTH,
  TASK_PRIORITIES,
  TASK_TITLE_MAX_LENGTH,
} from '../../data/tasks.data';
import { TASKS_SCOPE } from '../../data/tasks-scope.data';
import { provideTasksPageScope } from '../../providers/transloco.provider';
import { TasksService } from '../../services/tasks.service';
import { TaskDialogData } from '../../types/task-dialog-data.interface';
import { TaskFormControls } from '../../types/task-form.interface';
import { TaskOption } from '../../types/task-option.interface';
import { TaskRelationGroup } from '../../types/task-relation-group.interface';

@Component({
  selector: 'moss-task-dialog',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxDatePicker,
    TxDialogClose,
    TxDialogContent,
    TxDialogFooter,
    TxDialogHeader,
    TxField,
    TxInput,
    TxSelect,
    TxTextarea,
    TxScrollToInvalid,
  ],
  providers: [provideTasksPageScope()],
  templateUrl: './task-dialog.component.html',
  styleUrl: './task-dialog.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskDialogComponent {
  private tasksService = inject(TasksService);
  private destroyRef = inject(DestroyRef);
  private dialogRef = injectDialogRef();
  private priorityLabels = translateObjectSignal('priority', {}, TASKS_SCOPE);
  private relationKindLabels = translateObjectSignal('relationKinds', {}, TASKS_SCOPE);

  protected readonly data = injectDialogData<TaskDialogData>();
  protected readonly isEdit = !!this.data.task;
  protected readonly isSaving = this.tasksService.isSaving;
  protected readonly fieldErrors = this.tasksService.fieldErrors;
  protected readonly titleMaxLength = TASK_TITLE_MAX_LENGTH;
  protected readonly notesMaxLength = TASK_NOTES_MAX_LENGTH;

  protected readonly form = new FormGroup<TaskFormControls>({
    title: new FormControl(this.data.task?.title ?? '', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(TASK_TITLE_MAX_LENGTH)],
    }),
    dueAt: new FormControl<Date | null>(
      this.data.task ? new Date(this.data.task.dueAt) : this.data.dueAt,
      { validators: [Validators.required] },
    ),
    priority: new FormControl(this.data.task?.priority ?? TaskPriority.Medium, {
      nonNullable: true,
    }),
    relationId: new FormControl<string | null>(this.data.task?.relation?.id ?? null),
    notes: new FormControl(this.data.task?.notes ?? '', {
      nonNullable: true,
      validators: [Validators.maxLength(TASK_NOTES_MAX_LENGTH)],
    }),
  });

  protected readonly priorityOptions = computed<TaskOption[]>(() => {
    const labels = this.priorityLabels();
    return TASK_PRIORITIES.map((priority) => ({
      value: priority,
      label: labels?.[priority] ?? '',
    }));
  });
  protected readonly relationGroups = computed<TaskRelationGroup[]>(() => {
    const labels = this.relationKindLabels();
    const relations = this.tasksService.relationList();
    return Object.values(TaskRelationKind).map((kind) => ({
      label: labels?.[kind] ?? '',
      items: relations
        .filter((relation) => relation.kind === kind)
        .map((relation) => ({ value: relation.id, label: relation.name })),
    }));
  });

  constructor() {
    this.tasksService.clearFieldErrors();
  }

  saveTask(): void {
    const { title, dueAt, priority, relationId, notes } = this.form.getRawValue();
    if (!dueAt) {
      return;
    }
    this.tasksService
      .saveTask(
        { title, dueAt: dueAt.toISOString(), priority, relationId, notes },
        this.data.task?.id,
      )
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(() => void this.dialogRef.close());
  }
}
