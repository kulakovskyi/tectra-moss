import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { ORG_CHART_SKELETON_TILES } from '../../data/org-chart.data';

@Component({
  selector: 'moss-org-chart-skeleton',
  imports: [TxSkeleton],
  templateUrl: './org-chart-skeleton.component.html',
  styleUrl: './org-chart-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class OrgChartSkeletonComponent {
  protected readonly tiles = ORG_CHART_SKELETON_TILES;
}
