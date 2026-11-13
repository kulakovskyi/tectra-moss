import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const AUTH_FLOW_SCOPE: ProviderScope = {
  scope: MossTranslationScope.AuthFlow,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
