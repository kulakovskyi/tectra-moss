import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ListPage,
  MockBackendService,
  mockListPage,
  notFoundError,
  unauthorizedError,
  validationError,
} from '@moss-api/shared/http';
import { SessionTokenService } from '@moss-api/shared/session';
import { ContactsApiService } from './contacts-api.service';
import {
  Contact,
  ContactDraft,
  ContactOwner,
  ContactsBulkUpdate,
  ContactsQuery,
} from '../dto/contact.dto';
import {
  CONTACT_OWNERS,
  CONTACTS_IMPORT_ROWS_PER_SECOND,
  createContactsFixtures,
} from '../data/contacts-fixtures.data';
import {
  createContactActivityFixtures,
  createContactDealFixtures,
  createContactFileFixtures,
  createContactNoteFixtures,
} from '../data/contact-details-fixtures.data';
import {
  ContactActivity,
  ContactDeal,
  ContactFile,
  ContactNote,
  ContactNoteDraft,
} from '../dto/contact-details.dto';
import { ContactActivityKind } from '../dto/contact-activity-kind.enum';
import { ContactsImportJob, ContactsImportRow } from '../dto/contacts-import.dto';
import { ContactsImportStatus } from '../dto/contacts-import-status.enum';
import { ContactStatus } from '../dto/contact-status.enum';
import { MS_IN_SECOND } from '@tectra-ng/utils/date';

@Injectable({ providedIn: 'root' })
export class ContactsMockApiService extends ContactsApiService {
  private mockBackendService = inject(MockBackendService);
  private sessionTokenService = inject(SessionTokenService);
  private readonly contacts = signal<Contact[]>(createContactsFixtures());
  private readonly activity = signal<ContactActivity[]>(createContactActivityFixtures());
  private readonly deals = signal<ContactDeal[]>(createContactDealFixtures());
  private readonly notes = signal<ContactNote[]>(createContactNoteFixtures());
  private readonly files = signal<ContactFile[]>(createContactFileFixtures());
  private readonly imports = new Map<
    string,
    { rows: ContactsImportRow[]; startedAt: number; job: ContactsImportJob }
  >();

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

  listContactActivity(contactId: string): Observable<ContactActivity[]> {
    return this.mockBackendService.respond(() => {
      this.findContact(contactId);
      return this.newestFirst(this.activity().filter((item) => item.contactId === contactId));
    });
  }

  listContactDeals(contactId: string): Observable<ContactDeal[]> {
    return this.mockBackendService.respond(() => {
      this.findContact(contactId);
      return this.deals()
        .filter((deal) => deal.contactId === contactId)
        .sort((a, b) => a.closeDate.localeCompare(b.closeDate));
    });
  }

  listContactNotes(contactId: string): Observable<ContactNote[]> {
    return this.mockBackendService.respond(() => {
      this.findContact(contactId);
      return this.newestFirst(this.notes().filter((note) => note.contactId === contactId));
    });
  }

  createContactNote(contactId: string, draft: ContactNoteDraft): Observable<ContactNote> {
    return this.mockBackendService.respond(() => {
      this.findContact(contactId);
      const text = draft.text.trim();
      if (!text) {
        throw validationError({ text: 'required' });
      }
      const author = this.currentOwner();
      const note: ContactNote = {
        id: this.mockBackendService.nextId('note'),
        contactId,
        author,
        text,
        mentions: draft.mentions,
        createdAt: this.mockBackendService.now(),
      };
      this.notes.update((notes) => [note, ...notes]);
      this.logActivity(contactId, ContactActivityKind.NoteAdded, author.name, null);
      return note;
    });
  }

  deleteContactNote(contactId: string, noteId: string): Observable<void> {
    return this.mockBackendService.respond(() => {
      if (!this.notes().some((note) => note.id === noteId && note.contactId === contactId)) {
        throw notFoundError();
      }
      this.notes.update((notes) => notes.filter((note) => note.id !== noteId));
    });
  }

  listContactFiles(contactId: string): Observable<ContactFile[]> {
    return this.mockBackendService.respond(() => {
      this.findContact(contactId);
      return this.files()
        .filter((file) => file.contactId === contactId)
        .sort((a, b) => b.uploadedAt.localeCompare(a.uploadedAt));
    });
  }

  uploadContactFiles(contactId: string, files: File[]): Observable<ContactFile[]> {
    return this.mockBackendService.respond(() => {
      this.findContact(contactId);
      const author = this.currentOwner();
      const uploaded: ContactFile[] = files.map((file) => ({
        id: this.mockBackendService.nextId('file'),
        contactId,
        name: file.name,
        type: file.type,
        size: file.size,
        url: URL.createObjectURL(file),
        uploadedBy: author.name,
        uploadedAt: this.mockBackendService.now(),
      }));
      this.files.update((current) => [...uploaded, ...current]);
      uploaded.forEach((file) =>
        this.logActivity(contactId, ContactActivityKind.FileAdded, author.name, file.name),
      );
      return uploaded;
    });
  }

  deleteContactFile(contactId: string, fileId: string): Observable<void> {
    return this.mockBackendService.respond(() => {
      if (!this.files().some((file) => file.id === fileId && file.contactId === contactId)) {
        throw notFoundError();
      }
      this.files.update((files) => files.filter((file) => file.id !== fileId));
    });
  }

  startContactsImport(rows: ContactsImportRow[]): Observable<ContactsImportJob> {
    return this.mockBackendService.respond(() => {
      if (!rows.length) {
        throw validationError({ rows: 'required' });
      }
      const job: ContactsImportJob = {
        id: this.mockBackendService.nextId('import'),
        status: ContactsImportStatus.Running,
        total: rows.length,
        processed: 0,
        created: 0,
        skipped: 0,
      };
      this.imports.set(job.id, { rows, startedAt: Date.now(), job });
      return job;
    });
  }

  getContactsImport(id: string): Observable<ContactsImportJob> {
    return this.mockBackendService.respond(() => {
      const entry = this.imports.get(id);
      if (!entry) {
        throw notFoundError();
      }
      if (entry.job.status === ContactsImportStatus.Done) {
        return entry.job;
      }
      const elapsed = (Date.now() - entry.startedAt) / MS_IN_SECOND;
      const processed = Math.min(
        entry.job.total,
        Math.floor(elapsed * CONTACTS_IMPORT_ROWS_PER_SECOND),
      );
      entry.job = { ...entry.job, processed };
      if (processed === entry.job.total) {
        entry.job = {
          ...entry.job,
          ...this.importRows(entry.rows),
          status: ContactsImportStatus.Done,
        };
      }
      return entry.job;
    });
  }

  private importRows(rows: ContactsImportRow[]): Pick<ContactsImportJob, 'created' | 'skipped'> {
    const owner = this.currentOwner();
    const emails = new Set(this.contacts().map((contact) => contact.email));
    const created: Contact[] = [];
    rows.forEach((row) => {
      const email = row.email.trim().toLowerCase();
      if (!row.name.trim() || !email.includes('@') || emails.has(email)) {
        return;
      }
      emails.add(email);
      created.push({
        id: this.mockBackendService.nextId('contact'),
        name: row.name.trim(),
        email,
        phone: row.phone.trim(),
        company: row.company.trim(),
        jobTitle: row.jobTitle.trim(),
        status: row.status ?? ContactStatus.Lead,
        owner,
        lastActivityAt: null,
        createdAt: this.mockBackendService.now(),
      });
    });
    this.contacts.update((contacts) => [...created, ...contacts]);
    return { created: created.length, skipped: rows.length - created.length };
  }

  private currentOwner(): ContactOwner {
    const userId = this.sessionTokenService.value()?.replace('mock.', '');
    const owner = CONTACT_OWNERS.find((item) => item.id === userId);
    if (!owner) {
      throw unauthorizedError();
    }
    return owner;
  }

  private logActivity(
    contactId: string,
    kind: ContactActivityKind,
    actor: string,
    subject: string | null,
  ): void {
    const entry: ContactActivity = {
      id: this.mockBackendService.nextId('activity'),
      contactId,
      kind,
      actor,
      subject,
      createdAt: this.mockBackendService.now(),
    };
    this.activity.update((activity) => [entry, ...activity]);
  }

  private newestFirst<T extends { createdAt: string }>(items: T[]): T[] {
    return [...items].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }

  private queryContacts(query: ContactsQuery): ListPage<Contact> {
    return mockListPage(this.mockBackendService.visibleRows(this.contacts()), query, {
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
