import { TxIconName } from '@tectra-ng/icons';
import { NotificationChannel, NotificationEvent } from '@moss-api/settings';

export const NOTIFICATION_CHANNELS: readonly NotificationChannel[] = [
  NotificationChannel.Email,
  NotificationChannel.InApp,
  NotificationChannel.Push,
];

export const NOTIFICATION_CHANNEL_ICONS: Readonly<Record<NotificationChannel, TxIconName>> = {
  [NotificationChannel.Email]: 'envelope',
  [NotificationChannel.InApp]: 'bell',
  [NotificationChannel.Push]: 'mobile',
};

export const NOTIFICATION_EVENT_ICONS: Readonly<Record<NotificationEvent, TxIconName>> = {
  [NotificationEvent.DealWon]: 'trophy',
  [NotificationEvent.Mention]: 'at',
  [NotificationEvent.TaskDue]: 'calendar-clock',
  [NotificationEvent.InvoicePaid]: 'receipt',
  [NotificationEvent.ImportDone]: 'file-import',
  [NotificationEvent.WeeklyDigest]: 'chart-line',
};

export const NOTIFICATIONS_SKELETON_ROWS: readonly number[] = [1, 2, 3, 4, 5, 6];
