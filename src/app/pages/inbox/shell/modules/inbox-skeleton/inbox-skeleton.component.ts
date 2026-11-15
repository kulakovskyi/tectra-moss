import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { INBOX_SKELETON_MESSAGES, INBOX_SKELETON_ROWS } from '../../data/inbox.data';

@Component({
  selector: 'moss-inbox-skeleton',
  imports: [TxSkeleton],
  templateUrl: './inbox-skeleton.component.html',
  styleUrl: './inbox-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class InboxSkeletonComponent {
  protected readonly rows = INBOX_SKELETON_ROWS;
  protected readonly messages = INBOX_SKELETON_MESSAGES;
}
