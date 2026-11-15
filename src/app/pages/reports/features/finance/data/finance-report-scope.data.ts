import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const FINANCE_REPORT_SCOPE: ProviderScope = {
  scope: MossTranslationScope.FinanceReport,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
