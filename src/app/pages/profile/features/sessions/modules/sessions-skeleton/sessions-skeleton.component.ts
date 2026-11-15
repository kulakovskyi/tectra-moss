import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton, TxSkeletonTable } from '@tectra-ng/ui/skeleton';
import {
  PROFILE_SESSIONS_SKELETON_COLUMNS,
  PROFILE_SESSIONS_SKELETON_FACTS,
  PROFILE_SESSIONS_SKELETON_ROWS,
} from '../../data/profile-sessions.data';

@Component({
  selector: 'moss-sessions-skeleton',
  imports: [TxSkeleton, TxSkeletonTable],
  templateUrl: './sessions-skeleton.component.html',
  styleUrl: './sessions-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class SessionsSkeletonComponent {
  protected readonly rows = PROFILE_SESSIONS_SKELETON_ROWS;
  protected readonly columns = PROFILE_SESSIONS_SKELETON_COLUMNS;
  protected readonly facts = PROFILE_SESSIONS_SKELETON_FACTS;
}
