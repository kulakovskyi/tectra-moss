import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { REQUEST_SKELETON_ROWS } from '../../data/developers.data';

@Component({
  selector: 'moss-api-request-log-skeleton',
  imports: [TxSkeleton],
  templateUrl: './api-request-log-skeleton.component.html',
  styleUrl: './api-request-log-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class ApiRequestLogSkeletonComponent {
  protected readonly rows = Array.from({ length: REQUEST_SKELETON_ROWS }, (_, index) => index);
}
