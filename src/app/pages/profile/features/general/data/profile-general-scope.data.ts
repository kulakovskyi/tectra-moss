import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const PROFILE_GENERAL_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ProfileGeneral,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
