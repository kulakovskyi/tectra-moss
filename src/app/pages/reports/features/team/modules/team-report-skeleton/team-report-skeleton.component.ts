import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';

@Component({
  selector: 'moss-team-report-skeleton',
  imports: [TxSkeleton],
  templateUrl: './team-report-skeleton.component.html',
  styleUrl: './team-report-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class TeamReportSkeletonComponent {}
