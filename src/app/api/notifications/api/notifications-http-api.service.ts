import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { NotificationsApiService } from './notifications-api.service';
import {
  NotificationsQuery,
  NotificationsSummary,
  UserNotification,
} from '../dto/user-notification.dto';

@Injectable({ providedIn: 'root' })
export class NotificationsHttpApiService extends NotificationsApiService {
  private httpClient = inject(HttpClient);
  private route = 'notifications';

  listNotifications(query: NotificationsQuery): Observable<ListPage<UserNotification>> {
    return this.httpClient
      .get<ListPage<UserNotification>>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  getNotificationsSummary(): Observable<NotificationsSummary> {
    return this.httpClient
      .get<NotificationsSummary>(`${this.route}/summary`)
      .pipe(retryHttpReads());
  }

  markNotificationRead(id: string): Observable<UserNotification> {
    return this.httpClient.patch<UserNotification>(`${this.route}/${id}`, { read: true });
  }

  markAllNotificationsRead(): Observable<void> {
    return this.httpClient.post<void>(`${this.route}/read-all`, {});
  }
}
