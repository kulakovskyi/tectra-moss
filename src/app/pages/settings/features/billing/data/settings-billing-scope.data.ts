import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const SETTINGS_BILLING_SCOPE: ProviderScope = {
  scope: MossTranslationScope.SettingsBilling,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
