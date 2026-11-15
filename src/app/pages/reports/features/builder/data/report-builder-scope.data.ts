import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const REPORT_BUILDER_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ReportBuilder,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
