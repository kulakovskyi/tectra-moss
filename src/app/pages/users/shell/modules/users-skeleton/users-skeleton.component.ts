import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { TxSkeletonTable } from '@tectra-ng/ui/skeleton';
import { USERS_PAGE_SIZE, USERS_SKELETON_COLUMNS } from '../../data/users-page.data';

@Component({
  selector: 'moss-users-skeleton',
  imports: [TxSkeletonTable],
  templateUrl: './users-skeleton.component.html',
  styleUrl: './users-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class UsersSkeletonComponent {
  readonly rows = input(USERS_PAGE_SIZE);

  protected readonly columns = USERS_SKELETON_COLUMNS;
}
