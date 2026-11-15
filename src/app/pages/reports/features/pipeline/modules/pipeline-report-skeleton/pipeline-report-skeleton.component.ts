import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';

@Component({
  selector: 'moss-pipeline-report-skeleton',
  imports: [TxSkeleton],
  templateUrl: './pipeline-report-skeleton.component.html',
  styleUrl: './pipeline-report-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class PipelineReportSkeletonComponent {}
