import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';

@Component({
  selector: 'moss-finance-report-skeleton',
  imports: [TxSkeleton],
  templateUrl: './finance-report-skeleton.component.html',
  styleUrl: './finance-report-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class FinanceReportSkeletonComponent {}
