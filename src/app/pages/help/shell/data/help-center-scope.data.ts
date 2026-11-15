import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const HELP_CENTER_SCOPE: ProviderScope = {
  scope: MossTranslationScope.HelpCenter,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
