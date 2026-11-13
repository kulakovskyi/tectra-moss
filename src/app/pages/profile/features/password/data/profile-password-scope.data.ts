import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const PROFILE_PASSWORD_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ProfilePassword,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
