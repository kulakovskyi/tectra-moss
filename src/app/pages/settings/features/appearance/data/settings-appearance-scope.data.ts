import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const SETTINGS_APPEARANCE_SCOPE: ProviderScope = {
  scope: MossTranslationScope.SettingsAppearance,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
