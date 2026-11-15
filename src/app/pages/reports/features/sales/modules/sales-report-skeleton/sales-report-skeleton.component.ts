import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';

@Component({
  selector: 'moss-sales-report-skeleton',
  imports: [TxSkeleton],
  templateUrl: './sales-report-skeleton.component.html',
  styleUrl: './sales-report-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class SalesReportSkeletonComponent {}
