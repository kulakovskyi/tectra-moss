import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const INVOICES_LIST_SCOPE: ProviderScope = {
  scope: MossTranslationScope.InvoicesList,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
