import { ChangeDetectionStrategy, Component, DestroyRef, computed, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxIcon } from '@tectra-ng/icons';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxOverlayBadge } from '@tectra-ng/ui/overlay-badge';
import {
  TxPopover,
  TxPopoverContent,
  TxPopoverFooter,
  TxPopoverTrigger,
} from '@tectra-ng/ui/popover';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTabItem, TxTabValue, TxTabs } from '@tectra-ng/ui/tabs';
import { TxTimeline, TxTimelineContent, TxTimelineMarker } from '@tectra-ng/ui/timeline';
import { NotificationsFilter, UserNotification } from '@moss-api/notifications';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { AUTH_SCOPE } from '../../data/auth-scope.data';
import {
  NOTIFICATIONS_FILTERS,
  NOTIFICATIONS_TIMELINE_PT,
  NOTIFICATIONS_UNREAD_MAX,
} from '../../data/notifications.data';
import {
  TOP_BAR_BADGE_DT,
  TOP_BAR_ICON_BUTTON_DT,
  TOP_BAR_POPOVER_DT,
} from '../../data/top-bar.data';
import { NotificationIconPipe } from '../../pipes/notification-icon.pipe';
import { toNotificationsFilter } from '../../functions/to-notifications-filter';
import { NotificationsService } from '../../services/notifications.service';
import { AuthNotificationItemComponent } from '../auth-notification-item/auth-notification-item.component';

@Component({
  selector: 'moss-auth-notifications',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxIcon,
    TxButton,
    TxMessage,
    TxOverlayBadge,
    TxPopover,
    TxPopoverContent,
    TxPopoverFooter,
    TxPopoverTrigger,
    TxSkeleton,
    TxTabs,
    TxTimeline,
    TxTimelineContent,
    TxTimelineMarker,
    ErrorMessagePipe,
    NotificationIconPipe,
    AuthNotificationItemComponent,
  ],
  templateUrl: './auth-notifications.component.html',
  styleUrl: './auth-notifications.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AuthNotificationsComponent {
  private notificationsService = inject(NotificationsService);
  private destroyRef = inject(DestroyRef);

  private tabTexts = translateObjectSignal('notifications.tabs', {}, AUTH_SCOPE);

  protected readonly popoverDt = TOP_BAR_POPOVER_DT;
  protected readonly buttonDt = TOP_BAR_ICON_BUTTON_DT;
  protected readonly badgeDt = TOP_BAR_BADGE_DT;
  protected readonly timelinePt = NOTIFICATIONS_TIMELINE_PT;
  protected readonly unreadMax = NOTIFICATIONS_UNREAD_MAX;
  protected readonly skeletonRows = [1, 2, 3, 4];
  protected readonly filter = this.notificationsService.filter;
  protected readonly items = this.notificationsService.items;
  protected readonly notifications = this.notificationsService.notifications;
  protected readonly unreadCount = this.notificationsService.unreadCount;
  protected readonly isMarkingAll = this.notificationsService.isMarkingAll;

  protected readonly tabs = computed<TxTabItem[]>(() => {
    const texts = this.tabTexts();
    const badges: Record<NotificationsFilter, number> = {
      [NotificationsFilter.All]: 0,
      [NotificationsFilter.Unread]: this.notificationsService.unreadCount(),
      [NotificationsFilter.Mentions]: this.notificationsService.unreadMentionsCount(),
    };
    return NOTIFICATIONS_FILTERS.map((filter) => ({
      value: filter,
      label: texts?.[filter] ?? '',
      badge: badges[filter] || null,
    }));
  });

  openNotifications(): void {
    this.notificationsService.openNotifications();
  }

  closeNotifications(): void {
    this.notificationsService.closeNotifications();
  }

  changeFilter(value: TxTabValue | undefined): void {
    this.notificationsService.changeFilter(toNotificationsFilter(value));
  }

  reloadNotifications(): void {
    this.notificationsService.reloadNotifications();
  }

  openNotification(notification: UserNotification): void {
    this.notificationsService
      .markNotificationRead(notification)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }

  markAllNotificationsRead(): void {
    this.notificationsService
      .markAllNotificationsRead()
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe();
  }
}
