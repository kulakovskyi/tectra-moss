import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const DEAL_DETAIL_SCOPE: ProviderScope = {
  scope: MossTranslationScope.DealDetail,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
