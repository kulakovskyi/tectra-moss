import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const INBOX_SCOPE: ProviderScope = {
  scope: MossTranslationScope.InboxPage,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
