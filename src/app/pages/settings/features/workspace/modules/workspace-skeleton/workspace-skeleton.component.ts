import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';

@Component({
  selector: 'moss-workspace-skeleton',
  imports: [TxSkeleton],
  templateUrl: './workspace-skeleton.component.html',
  styleUrl: './workspace-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class WorkspaceSkeletonComponent {}
