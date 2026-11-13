import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const CONTACTS_STATE_SCOPE: ProviderScope = {
  scope: MossTranslationScope.Contacts,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
