import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective } from '@jsverse/transloco';
import { TasksSummary } from '@moss-api/tasks';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxProgressBar } from '@tectra-ng/ui/progress-bar';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';

@Component({
  selector: 'moss-tasks-today',
  imports: [TranslocoDirective, TxButton, TxCard, TxProgressBar, TxPluralFormPipe],
  templateUrl: './tasks-today.component.html',
  styleUrl: './tasks-today.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TasksTodayComponent {
  readonly summary = input.required<TasksSummary | undefined>();

  readonly overdueShown = output<void>();

  protected readonly progress = computed(() => {
    const summary = this.summary();
    return summary?.dueToday ? Math.round((summary.doneToday / summary.dueToday) * 100) : 0;
  });
}
