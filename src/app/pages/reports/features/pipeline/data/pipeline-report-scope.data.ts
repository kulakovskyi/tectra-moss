import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const PIPELINE_REPORT_SCOPE: ProviderScope = {
  scope: MossTranslationScope.PipelineReport,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
