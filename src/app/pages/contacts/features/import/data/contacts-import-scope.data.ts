import { ProviderScope } from '@jsverse/transloco';
import { MossTranslationScope, scopeLoader } from '@moss-pages/shared/i18n';

export const CONTACTS_IMPORT_SCOPE: ProviderScope = {
  scope: MossTranslationScope.ContactsImport,
  loader: scopeLoader((language, root) => import(`../${root}/${language}.json`)),
};
