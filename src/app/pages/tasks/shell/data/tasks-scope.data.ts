import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const TASKS_SCOPE: ProviderScope = {
  scope: MossTranslationScope.TasksPage,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
