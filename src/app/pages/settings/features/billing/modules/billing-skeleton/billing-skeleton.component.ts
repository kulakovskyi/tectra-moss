import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton, TxSkeletonTable } from '@tectra-ng/ui/skeleton';
import { BILLING_SKELETON_PLANS } from '../../data/settings-billing.data';

@Component({
  selector: 'moss-billing-skeleton',
  imports: [TxSkeleton, TxSkeletonTable],
  templateUrl: './billing-skeleton.component.html',
  styleUrl: './billing-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class BillingSkeletonComponent {
  protected readonly plans = BILLING_SKELETON_PLANS;
}
