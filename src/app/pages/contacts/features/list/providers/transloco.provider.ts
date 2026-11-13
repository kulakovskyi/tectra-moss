import { provideTranslocoScope } from '@jsverse/transloco';
import { CONTACTS_LIST_SCOPE } from '../data/contacts-list-scope.data';

export function provideContactsListScope() {
  return provideTranslocoScope(CONTACTS_LIST_SCOPE);
}
