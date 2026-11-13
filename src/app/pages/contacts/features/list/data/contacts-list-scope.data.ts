import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const CONTACTS_LIST_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ContactsList,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
