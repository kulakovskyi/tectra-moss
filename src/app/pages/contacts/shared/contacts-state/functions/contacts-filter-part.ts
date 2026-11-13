import { ContactsQuery } from '@moss-api/contacts';
import { ContactsFiltersPatch } from '../types/contacts-filters-patch.type';

export function contactsFilterPart(query: ContactsQuery): Required<ContactsFiltersPatch> {
  return { search: query.search, status: query.status, ownerId: query.ownerId };
}
