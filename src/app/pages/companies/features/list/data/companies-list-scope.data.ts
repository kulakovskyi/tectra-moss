import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const COMPANIES_LIST_SCOPE: ProviderScope = {
  scope: MossTranslationScope.CompaniesList,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
