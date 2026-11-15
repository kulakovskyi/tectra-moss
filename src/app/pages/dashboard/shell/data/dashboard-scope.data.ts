import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const DASHBOARD_SCOPE: ProviderScope = {
  scope: MossTranslationScope.Dashboard,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
