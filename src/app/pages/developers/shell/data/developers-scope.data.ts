import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const DEVELOPERS_SCOPE: ProviderScope = {
  scope: MossTranslationScope.DevelopersPage,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
