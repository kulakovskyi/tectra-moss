import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const SETTINGS_WORKSPACE_SCOPE: ProviderScope = {
  scope: MossTranslationScope.SettingsWorkspace,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
