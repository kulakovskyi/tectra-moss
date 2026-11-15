import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { DEAL_DETAIL_SKELETON_ROWS } from '../../data/deal-detail.data';

@Component({
  selector: 'moss-deal-detail-skeleton',
  imports: [TxSkeleton],
  templateUrl: './deal-detail-skeleton.component.html',
  styleUrl: './deal-detail-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class DealDetailSkeletonComponent {
  protected readonly rows = DEAL_DETAIL_SKELETON_ROWS;
}
