import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';

@Component({
  selector: 'moss-report-builder-skeleton',
  imports: [TxSkeleton],
  templateUrl: './report-builder-skeleton.component.html',
  styleUrl: './report-builder-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class ReportBuilderSkeletonComponent {}
