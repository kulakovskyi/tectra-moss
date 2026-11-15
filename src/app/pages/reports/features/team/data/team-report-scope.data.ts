import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const TEAM_REPORT_SCOPE: ProviderScope = {
  scope: MossTranslationScope.TeamReport,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
