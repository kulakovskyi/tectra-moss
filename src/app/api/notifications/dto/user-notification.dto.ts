import { ListQuery } from '@moss-api/shared/http';
import { NotificationKind } from './notification-kind.enum';
import { NotificationsFilter } from './notifications-filter.enum';

export interface UserNotification {
  id: string;
  kind: NotificationKind;
  actor: string | null;
  target: string;
  link: string;
  read: boolean;
  createdAt: string;
}

export interface NotificationsQuery extends ListQuery {
  filter: NotificationsFilter;
}

export interface NotificationsSummary {
  unread: number;
  mentions: number;
}
