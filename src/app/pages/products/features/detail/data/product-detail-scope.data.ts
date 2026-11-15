import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const PRODUCT_DETAIL_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ProductDetail,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
