import { TxIconName } from '@tectra-ng/icons';
import { NotificationKind, NotificationsFilter, NotificationsQuery } from '@moss-api/notifications';

export const NOTIFICATIONS_PAGE_QUERY: Omit<NotificationsQuery, 'filter'> = {
  page: 1,
  limit: 20,
  sortField: 'createdAt',
  sortOrder: 'desc',
  search: '',
};

export const NOTIFICATIONS_FILTERS: readonly NotificationsFilter[] = [
  NotificationsFilter.All,
  NotificationsFilter.Unread,
  NotificationsFilter.Mentions,
];

export const NOTIFICATION_KIND_ICONS: Record<NotificationKind, TxIconName> = {
  [NotificationKind.DealWon]: 'trophy',
  [NotificationKind.DealMoved]: 'arrow-right',
  [NotificationKind.Mention]: 'at',
  [NotificationKind.Comment]: 'comment',
  [NotificationKind.ContactAssigned]: 'user-plus',
  [NotificationKind.TaskDue]: 'calendar',
  [NotificationKind.InvoicePaid]: 'dollar',
  [NotificationKind.ImportDone]: 'upload',
};

export const NOTIFICATIONS_UNREAD_MAX = 9;
