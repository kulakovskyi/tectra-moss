import { ContactsQuery } from '@moss-api/contacts';

export const CONTACTS_PAGE_SIZE = 10;

export const CONTACTS_PAGE_SIZES = [10, 20, 50];

export const CONTACTS_INITIAL_FILTERS: ContactsQuery = {
  page: 1,
  limit: CONTACTS_PAGE_SIZE,
  sortField: 'lastActivityAt',
  sortOrder: 'desc',
  search: '',
  status: [],
  ownerId: null,
};
