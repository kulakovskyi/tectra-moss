import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import {
  NotificationsQuery,
  NotificationsSummary,
  UserNotification,
} from '../dto/user-notification.dto';

export abstract class NotificationsApiService {
  abstract listNotifications(query: NotificationsQuery): Observable<ListPage<UserNotification>>;
  abstract getNotificationsSummary(): Observable<NotificationsSummary>;
  abstract markNotificationRead(id: string): Observable<UserNotification>;
  abstract markAllNotificationsRead(): Observable<void>;
}
