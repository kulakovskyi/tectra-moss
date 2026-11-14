import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { ContactsApiService } from './contacts-api.service';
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

@Injectable({ providedIn: 'root' })
export class ContactsHttpApiService extends ContactsApiService {
  private httpClient = inject(HttpClient);
  private route = 'contacts';

  listContacts(query: ContactsQuery): Observable<ListPage<Contact>> {
    return this.httpClient
      .get<ListPage<Contact>>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  exportContacts(query: ContactsQuery): Observable<Contact[]> {
    return this.httpClient
      .get<Contact[]>(`${this.route}/export`, {
        params: buildHttpParams({ ...query, page: null, limit: null }),
      })
      .pipe(retryHttpReads());
  }

  listContactOwners(): Observable<ContactOwner[]> {
    return this.httpClient.get<ContactOwner[]>(`${this.route}/owners`).pipe(retryHttpReads());
  }

  getContact(id: string): Observable<Contact> {
    return this.httpClient.get<Contact>(`${this.route}/${id}`).pipe(retryHttpReads());
  }

  createContact(draft: ContactDraft): Observable<Contact> {
    return this.httpClient.post<Contact>(this.route, draft);
  }

  updateContact(id: string, draft: ContactDraft): Observable<Contact> {
    return this.httpClient.put<Contact>(`${this.route}/${id}`, draft);
  }

  deleteContact(id: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.route}/${id}`);
  }

  updateContacts(update: ContactsBulkUpdate): Observable<Contact[]> {
    return this.httpClient.patch<Contact[]>(`${this.route}/bulk`, update);
  }

  deleteContacts(ids: string[]): Observable<void> {
    return this.httpClient.post<void>(`${this.route}/bulk-delete`, { ids });
  }

  listContactActivity(contactId: string): Observable<ContactActivity[]> {
    return this.httpClient
      .get<ContactActivity[]>(`${this.route}/${contactId}/activity`)
      .pipe(retryHttpReads());
  }

  listContactDeals(contactId: string): Observable<ContactDeal[]> {
    return this.httpClient
      .get<ContactDeal[]>(`${this.route}/${contactId}/deals`)
      .pipe(retryHttpReads());
  }

  listContactNotes(contactId: string): Observable<ContactNote[]> {
    return this.httpClient
      .get<ContactNote[]>(`${this.route}/${contactId}/notes`)
      .pipe(retryHttpReads());
  }

  createContactNote(contactId: string, draft: ContactNoteDraft): Observable<ContactNote> {
    return this.httpClient.post<ContactNote>(`${this.route}/${contactId}/notes`, draft);
  }

  deleteContactNote(contactId: string, noteId: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.route}/${contactId}/notes/${noteId}`);
  }

  listContactFiles(contactId: string): Observable<ContactFile[]> {
    return this.httpClient
      .get<ContactFile[]>(`${this.route}/${contactId}/files`)
      .pipe(retryHttpReads());
  }

  uploadContactFiles(contactId: string, files: File[]): Observable<ContactFile[]> {
    const body = new FormData();
    files.forEach((file) => body.append('files', file, file.name));
    return this.httpClient.post<ContactFile[]>(`${this.route}/${contactId}/files`, body);
  }

  deleteContactFile(contactId: string, fileId: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.route}/${contactId}/files/${fileId}`);
  }

  startContactsImport(rows: ContactsImportRow[]): Observable<ContactsImportJob> {
    return this.httpClient.post<ContactsImportJob>(`${this.route}/imports`, { rows });
  }

  getContactsImport(id: string): Observable<ContactsImportJob> {
    return this.httpClient.get<ContactsImportJob>(`${this.route}/imports/${id}`);
  }
}
