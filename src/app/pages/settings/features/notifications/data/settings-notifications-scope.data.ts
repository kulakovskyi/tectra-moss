import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const SETTINGS_NOTIFICATIONS_SCOPE: ProviderScope = {
  scope: MossTranslationScope.SettingsNotifications,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
