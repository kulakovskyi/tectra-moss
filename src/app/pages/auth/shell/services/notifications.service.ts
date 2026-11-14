import { Injectable, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { EMPTY, Observable, catchError, finalize, map, tap } from 'rxjs';
import {
  NotificationsApiService,
  NotificationsFilter,
  UserNotification,
} from '@moss-api/notifications';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { NOTIFICATIONS_PAGE_QUERY } from '../data/notifications.data';

@Injectable()
export class NotificationsService {
  private notificationsApiService = inject(NotificationsApiService);
  private apiErrorsService = inject(ApiErrorsService);

  private readonly isPanelOpen = signal(false);

  readonly filter = signal<NotificationsFilter>(NotificationsFilter.All);
  readonly isMarkingAll = signal(false);

  readonly summary = rxResource({
    stream: () => this.notificationsApiService.getNotificationsSummary(),
  });

  readonly notifications = rxResource({
    params: () =>
      this.isPanelOpen() ? { ...NOTIFICATIONS_PAGE_QUERY, filter: this.filter() } : undefined,
    stream: ({ params }) =>
      this.notificationsApiService.listNotifications(params).pipe(map((page) => page.items)),
  });

  readonly items = linkedSignal<UserNotification[] | undefined, UserNotification[] | undefined>({
    source: () => (this.notifications.hasValue() ? this.notifications.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly unreadCount = computed(() =>
    this.summary.hasValue() ? this.summary.value().unread : 0,
  );
  readonly unreadMentionsCount = computed(() =>
    this.summary.hasValue() ? this.summary.value().mentions : 0,
  );

  openNotifications(): void {
    this.isPanelOpen.set(true);
    this.summary.reload();
  }

  closeNotifications(): void {
    this.isPanelOpen.set(false);
  }

  changeFilter(filter: NotificationsFilter): void {
    this.filter.set(filter);
  }

  reloadNotifications(): void {
    this.notifications.reload();
  }

  markNotificationRead(notification: UserNotification): Observable<UserNotification> {
    if (notification.read) {
      return EMPTY;
    }
    return this.notificationsApiService.markNotificationRead(notification.id).pipe(
      tap((updated) => {
        this.items.update((items) =>
          items?.map((item) => (item.id === updated.id ? updated : item)),
        );
        this.summary.reload();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
    );
  }

  markAllNotificationsRead(): Observable<void> {
    this.isMarkingAll.set(true);
    return this.notificationsApiService.markAllNotificationsRead().pipe(
      tap(() => {
        this.items.update((items) => items?.map((item) => ({ ...item, read: true })));
        this.summary.reload();
        this.notifications.reload();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isMarkingAll.set(false)),
    );
  }
}
