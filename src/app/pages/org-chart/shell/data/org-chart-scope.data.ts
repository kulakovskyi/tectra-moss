import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const ORG_CHART_SCOPE: ProviderScope = {
  scope: MossTranslationScope.OrgChartPage,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
