import { NotificationChannel } from './notification-channel.enum';
import { NotificationEvent } from './notification-event.enum';

export type NotificationRule = { event: NotificationEvent } & Record<NotificationChannel, boolean>;

export interface NotificationPreferences {
  rules: NotificationRule[];
  updatedAt: string;
}
