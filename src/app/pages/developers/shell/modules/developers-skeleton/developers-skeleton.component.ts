import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton, TxSkeletonTable } from '@tectra-ng/ui/skeleton';
import { API_KEYS_SKELETON_COLUMNS, API_KEYS_SKELETON_ROWS } from '../../data/developers.data';

@Component({
  selector: 'moss-developers-skeleton',
  imports: [TxSkeleton, TxSkeletonTable],
  templateUrl: './developers-skeleton.component.html',
  styleUrl: './developers-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class DevelopersSkeletonComponent {
  protected readonly rows = API_KEYS_SKELETON_ROWS;
  protected readonly columns = API_KEYS_SKELETON_COLUMNS;
}
