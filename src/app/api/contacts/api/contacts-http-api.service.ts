import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { ContactsApiService } from './contacts-api.service';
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
}
