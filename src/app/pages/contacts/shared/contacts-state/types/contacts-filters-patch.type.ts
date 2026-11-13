import { ContactsQuery } from '@moss-api/contacts';

export type ContactsFiltersPatch = Partial<Pick<ContactsQuery, 'search' | 'status' | 'ownerId'>>;
