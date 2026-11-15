import { NotificationChannel } from '@moss-api/settings';

export interface NotificationChannelToggle {
  channel: NotificationChannel;
  enabled: boolean;
}
