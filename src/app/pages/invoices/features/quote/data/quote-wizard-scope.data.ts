import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const QUOTE_WIZARD_SCOPE: ProviderScope = {
  scope: MossTranslationScope.QuoteWizard,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
