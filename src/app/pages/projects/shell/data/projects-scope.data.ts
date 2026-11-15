import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const PROJECTS_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ProjectsTimeline,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
