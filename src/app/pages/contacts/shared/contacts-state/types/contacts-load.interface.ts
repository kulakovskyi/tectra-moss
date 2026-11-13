import { Contact, ContactsQuery } from '@moss-api/contacts';
import { ListPage } from '@moss-api/shared/http';

export interface ContactsLoad {
  query: ContactsQuery;
  page: ListPage<Contact>;
}
