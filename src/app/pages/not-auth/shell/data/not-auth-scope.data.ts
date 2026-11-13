import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const NOT_AUTH_SCOPE: ProviderScope = {
  scope: MossTranslationScope.NotAuth,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
