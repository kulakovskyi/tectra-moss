import { Pipe, PipeTransform } from '@angular/core';
import { TxIconName } from '@tectra-ng/icons';
import { UserNotification } from '@moss-api/notifications';
import { NOTIFICATION_KIND_ICONS } from '../data/notifications.data';

@Pipe({ name: 'mossNotificationIcon' })
export class NotificationIconPipe implements PipeTransform {
  transform(notification: UserNotification): TxIconName {
    return NOTIFICATION_KIND_ICONS[notification.kind];
  }
}
