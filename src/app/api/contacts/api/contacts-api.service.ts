import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import {
  Contact,
  ContactDraft,
  ContactOwner,
  ContactsBulkUpdate,
  ContactsQuery,
} from '../dto/contact.dto';

export abstract class ContactsApiService {
  abstract listContacts(query: ContactsQuery): Observable<ListPage<Contact>>;
  abstract exportContacts(query: ContactsQuery): Observable<Contact[]>;
  abstract listContactOwners(): Observable<ContactOwner[]>;
  abstract getContact(id: string): Observable<Contact>;
  abstract createContact(draft: ContactDraft): Observable<Contact>;
  abstract updateContact(id: string, draft: ContactDraft): Observable<Contact>;
  abstract deleteContact(id: string): Observable<void>;
  abstract updateContacts(update: ContactsBulkUpdate): Observable<Contact[]>;
  abstract deleteContacts(ids: string[]): Observable<void>;
}
