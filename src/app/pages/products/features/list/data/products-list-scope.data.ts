import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const PRODUCTS_LIST_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ProductsList,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
