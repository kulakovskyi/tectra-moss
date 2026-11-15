import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { DASHBOARD_SKELETON_TILES } from '../../data/dashboard.data';

@Component({
  selector: 'moss-dashboard-skeleton',
  imports: [TxSkeleton],
  templateUrl: './dashboard-skeleton.component.html',
  styleUrl: './dashboard-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class DashboardSkeletonComponent {
  protected readonly tiles = DASHBOARD_SKELETON_TILES;
}
