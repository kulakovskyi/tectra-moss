import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const SYSTEM_NOTICES_SCOPE: ProviderScope = {
  scope: MossTranslationScope.SystemNotices,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
