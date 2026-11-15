import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { DEALS_SKELETON_CARDS, DEALS_SKELETON_COLUMNS } from '../../data/deals-board.data';

@Component({
  selector: 'moss-deals-skeleton',
  imports: [TxSkeleton],
  templateUrl: './deals-skeleton.component.html',
  styleUrl: './deals-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class DealsSkeletonComponent {
  protected readonly columns = DEALS_SKELETON_COLUMNS;
  protected readonly cards = DEALS_SKELETON_CARDS;
}
