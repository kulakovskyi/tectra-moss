import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ListPage,
  MockBackendService,
  mockListPage,
  notFoundError,
  validationError,
} from '@moss-api/shared/http';
import { ContactsApiService } from './contacts-api.service';
import {
  Contact,
  ContactDraft,
  ContactOwner,
  ContactsBulkUpdate,
  ContactsQuery,
} from '../dto/contact.dto';
import { CONTACT_OWNERS, createContactsFixtures } from '../data/contacts-fixtures.data';

@Injectable({ providedIn: 'root' })
export class ContactsMockApiService extends ContactsApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly contacts = signal<Contact[]>(createContactsFixtures());

  listContacts(query: ContactsQuery): Observable<ListPage<Contact>> {
    return this.mockBackendService.respond(() => this.queryContacts(query));
  }

  exportContacts(query: ContactsQuery): Observable<Contact[]> {
    return this.mockBackendService.respond(
      () => this.queryContacts({ ...query, page: 1, limit: this.contacts().length || 1 }).items,
    );
  }

  listContactOwners(): Observable<ContactOwner[]> {
    return this.mockBackendService.respond(() => [...CONTACT_OWNERS]);
  }

  getContact(id: string): Observable<Contact> {
    return this.mockBackendService.respond(() => this.findContact(id));
  }

  createContact(draft: ContactDraft): Observable<Contact> {
    return this.mockBackendService.respond(() => {
      this.assertEmailFree(draft.email);
      const contact: Contact = {
        ...this.toContactFields(draft),
        id: this.mockBackendService.nextId('contact'),
        lastActivityAt: null,
        createdAt: this.mockBackendService.now(),
      };
      this.contacts.update((contacts) => [contact, ...contacts]);
      return contact;
    });
  }

  updateContact(id: string, draft: ContactDraft): Observable<Contact> {
    return this.mockBackendService.respond(() => {
      const current = this.findContact(id);
      this.assertEmailFree(draft.email, id);
      const contact: Contact = { ...current, ...this.toContactFields(draft) };
      this.contacts.update((contacts) => contacts.map((item) => (item.id === id ? contact : item)));
      return contact;
    });
  }

  deleteContact(id: string): Observable<void> {
    return this.mockBackendService.respond(() => {
      this.findContact(id);
      this.contacts.update((contacts) => contacts.filter((item) => item.id !== id));
    });
  }

  updateContacts(update: ContactsBulkUpdate): Observable<Contact[]> {
    return this.mockBackendService.respond(() => {
      update.ids.forEach((id) => this.findContact(id));
      const owner = update.ownerId
        ? CONTACT_OWNERS.find((item) => item.id === update.ownerId)
        : undefined;
      if (update.ownerId && !owner) {
        throw validationError({ ownerId: 'unknown' });
      }
      const ids = new Set(update.ids);
      const changed = this.contacts().map((contact) =>
        ids.has(contact.id)
          ? { ...contact, status: update.status ?? contact.status, owner: owner ?? contact.owner }
          : contact,
      );
      this.contacts.set(changed);
      return changed.filter((contact) => ids.has(contact.id));
    });
  }

  deleteContacts(ids: string[]): Observable<void> {
    return this.mockBackendService.respond(() => {
      ids.forEach((id) => this.findContact(id));
      const removed = new Set(ids);
      this.contacts.update((contacts) => contacts.filter((item) => !removed.has(item.id)));
    });
  }

  private queryContacts(query: ContactsQuery): ListPage<Contact> {
    return mockListPage(this.contacts(), query, {
      searchIn: ['name', 'email', 'company'],
      filter: (contact) =>
        (!query.status.length || query.status.includes(contact.status)) &&
        (!query.ownerId || contact.owner.id === query.ownerId),
      sortValue: (contact, field) =>
        field === 'owner' ? contact.owner.name : contact[field as keyof Contact],
    });
  }

  private findContact(id: string): Contact {
    const contact = this.contacts().find((item) => item.id === id);
    if (!contact) {
      throw notFoundError();
    }
    return contact;
  }

  private assertEmailFree(email: string, exceptId?: string): void {
    const normalized = email.trim().toLowerCase();
    if (this.contacts().some((item) => item.email === normalized && item.id !== exceptId)) {
      throw validationError({ email: 'taken' });
    }
  }

  private toContactFields(
    draft: ContactDraft,
  ): Omit<Contact, 'id' | 'lastActivityAt' | 'createdAt'> {
    const owner = CONTACT_OWNERS.find((item) => item.id === draft.ownerId);
    if (!owner) {
      throw validationError({ ownerId: 'unknown' });
    }
    return {
      name: draft.name.trim(),
      email: draft.email.trim().toLowerCase(),
      phone: draft.phone.trim(),
      company: draft.company.trim(),
      jobTitle: draft.jobTitle.trim(),
      status: draft.status,
      owner,
    };
  }
}
