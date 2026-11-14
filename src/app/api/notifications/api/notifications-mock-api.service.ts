import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import { ListPage, MockBackendService, mockListPage, notFoundError } from '@moss-api/shared/http';
import { NotificationsApiService } from './notifications-api.service';
import {
  NotificationsQuery,
  NotificationsSummary,
  UserNotification,
} from '../dto/user-notification.dto';
import { NotificationKind } from '../dto/notification-kind.enum';
import { NotificationsFilter } from '../dto/notifications-filter.enum';
import { createNotificationsFixtures } from '../data/notifications-fixtures.data';

@Injectable({ providedIn: 'root' })
export class NotificationsMockApiService extends NotificationsApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly notifications = signal<UserNotification[]>(
    createNotificationsFixtures(Date.now()),
  );

  listNotifications(query: NotificationsQuery): Observable<ListPage<UserNotification>> {
    return this.mockBackendService.respond(() =>
      mockListPage(this.mockBackendService.visibleRows(this.notifications()), query, {
        searchIn: ['actor', 'target'],
        filter: (notification) => this.matchesFilter(notification, query.filter),
      }),
    );
  }

  getNotificationsSummary(): Observable<NotificationsSummary> {
    return this.mockBackendService.respond(() => {
      const unread = this.mockBackendService
        .visibleRows(this.notifications())
        .filter((notification) => !notification.read);
      return {
        unread: unread.length,
        mentions: unread.filter((notification) => notification.kind === NotificationKind.Mention)
          .length,
      };
    });
  }

  markNotificationRead(id: string): Observable<UserNotification> {
    return this.mockBackendService.respond(() => {
      const current = this.notifications().find((notification) => notification.id === id);
      if (!current) {
        throw notFoundError();
      }
      const updated: UserNotification = { ...current, read: true };
      this.notifications.update((notifications) =>
        notifications.map((notification) => (notification.id === id ? updated : notification)),
      );
      return updated;
    });
  }

  markAllNotificationsRead(): Observable<void> {
    return this.mockBackendService.respond(() => {
      this.notifications.update((notifications) =>
        notifications.map((notification) => ({ ...notification, read: true })),
      );
    });
  }

  private matchesFilter(notification: UserNotification, filter: NotificationsFilter): boolean {
    switch (filter) {
      case NotificationsFilter.Unread:
        return !notification.read;
      case NotificationsFilter.Mentions:
        return notification.kind === NotificationKind.Mention;
      default:
        return true;
    }
  }
}
