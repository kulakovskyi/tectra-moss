import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { INTEGRATIONS_SKELETON_CARDS } from '../../data/settings-integrations.data';

@Component({
  selector: 'moss-integrations-skeleton',
  imports: [TxSkeleton],
  templateUrl: './integrations-skeleton.component.html',
  styleUrl: './integrations-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class IntegrationsSkeletonComponent {
  protected readonly cards = INTEGRATIONS_SKELETON_CARDS;
}
