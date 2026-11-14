import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import {
  ContactActivity,
  ContactDeal,
  ContactFile,
  ContactNote,
  ContactNoteDraft,
} from '../dto/contact-details.dto';
import { ContactsImportJob, ContactsImportRow } from '../dto/contacts-import.dto';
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
  abstract listContactActivity(contactId: string): Observable<ContactActivity[]>;
  abstract listContactDeals(contactId: string): Observable<ContactDeal[]>;
  abstract listContactNotes(contactId: string): Observable<ContactNote[]>;
  abstract createContactNote(contactId: string, draft: ContactNoteDraft): Observable<ContactNote>;
  abstract deleteContactNote(contactId: string, noteId: string): Observable<void>;
  abstract listContactFiles(contactId: string): Observable<ContactFile[]>;
  abstract uploadContactFiles(contactId: string, files: File[]): Observable<ContactFile[]>;
  abstract deleteContactFile(contactId: string, fileId: string): Observable<void>;
  abstract startContactsImport(rows: ContactsImportRow[]): Observable<ContactsImportJob>;
  abstract getContactsImport(id: string): Observable<ContactsImportJob>;
}
