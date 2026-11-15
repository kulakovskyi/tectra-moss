import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const SETTINGS_INTEGRATIONS_SCOPE: ProviderScope = {
  scope: MossTranslationScope.SettingsIntegrations,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
