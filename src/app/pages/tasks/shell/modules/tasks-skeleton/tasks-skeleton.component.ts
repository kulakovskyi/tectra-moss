import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TASKS_SKELETON_ROWS } from '../../data/tasks.data';

@Component({
  selector: 'moss-tasks-skeleton',
  imports: [TxSkeleton],
  templateUrl: './tasks-skeleton.component.html',
  styleUrl: './tasks-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class TasksSkeletonComponent {
  protected readonly rows = Array.from({ length: TASKS_SKELETON_ROWS }, (_, index) => index);
}
