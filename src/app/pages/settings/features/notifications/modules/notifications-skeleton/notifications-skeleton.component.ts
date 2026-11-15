import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import {
  NOTIFICATION_CHANNELS,
  NOTIFICATIONS_SKELETON_ROWS,
} from '../../data/settings-notifications.data';

@Component({
  selector: 'moss-notifications-skeleton',
  imports: [TxSkeleton],
  templateUrl: './notifications-skeleton.component.html',
  styleUrl: './notifications-skeleton.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { 'aria-hidden': 'true' },
})
export class NotificationsSkeletonComponent {
  protected readonly rows = NOTIFICATIONS_SKELETON_ROWS;
  protected readonly channels = NOTIFICATION_CHANNELS;
}
