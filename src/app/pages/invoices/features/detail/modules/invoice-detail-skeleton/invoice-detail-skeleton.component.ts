import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';

@Component({
  selector: 'moss-invoice-detail-skeleton',
  imports: [TxSkeleton],
  templateUrl: './invoice-detail-skeleton.component.html',
  styleUrl: './invoice-detail-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class InvoiceDetailSkeletonComponent {
  protected readonly lines = [1, 2, 3, 4];
  protected readonly events = [1, 2, 3];
}
