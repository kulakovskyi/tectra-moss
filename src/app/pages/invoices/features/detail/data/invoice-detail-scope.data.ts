import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const INVOICE_DETAIL_SCOPE: ProviderScope = {
  scope: MossTranslationScope.InvoiceDetail,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
