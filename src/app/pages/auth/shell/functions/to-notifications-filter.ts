import { NotificationsFilter } from '@moss-api/notifications';
import { NOTIFICATIONS_FILTERS } from '../data/notifications.data';

export function toNotificationsFilter(value: unknown): NotificationsFilter {
  return NOTIFICATIONS_FILTERS.find((filter) => filter === value) ?? NotificationsFilter.All;
}
