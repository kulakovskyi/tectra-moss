import { provideTranslocoScope } from '@jsverse/transloco';
import { CONTACTS_IMPORT_SCOPE } from '../data/contacts-import-scope.data';

export function provideContactsImportScope() {
  return provideTranslocoScope(CONTACTS_IMPORT_SCOPE);
}
