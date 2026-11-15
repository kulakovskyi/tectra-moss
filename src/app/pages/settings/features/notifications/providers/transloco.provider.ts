import { provideTranslocoScope } from '@jsverse/transloco';
import { SETTINGS_NOTIFICATIONS_SCOPE } from '../data/settings-notifications-scope.data';

export function provideSettingsNotificationsScope() {
  return provideTranslocoScope(SETTINGS_NOTIFICATIONS_SCOPE);
}
