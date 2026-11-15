import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const CALENDAR_SCOPE: ProviderScope = {
  scope: MossTranslationScope.CalendarPage,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
