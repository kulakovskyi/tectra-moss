import { FormControl } from '@angular/forms';
import { TaskPriority } from '@moss-api/tasks';

export interface TaskFormControls {
  title: FormControl<string>;
  dueAt: FormControl<Date | null>;
  priority: FormControl<TaskPriority>;
  relationId: FormControl<string | null>;
  notes: FormControl<string>;
}
