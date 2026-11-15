import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const COMPANY_DETAIL_SCOPE: ProviderScope = {
  scope: MossTranslationScope.CompanyDetail,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
