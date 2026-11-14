import {
  Injectable,
  ResourceRef,
  Signal,
  computed,
  inject,
  linkedSignal,
  signal,
} from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxTableLazyLoadEvent } from '@tectra-ng/ui/table';
import { pageToFirst } from '@tectra-ng/ui/paginator';
import { TxToastService } from '@tectra-ng/ui/toast';
import { isSameValue, txFilterState } from '@tectra-ng/utils/filter-state';
import { EMPTY, Observable, catchError, finalize, firstValueFrom, map, tap } from 'rxjs';
import { Contact, ContactDraft, ContactsApiService, ContactsBulkPatch } from '@moss-api/contacts';
import { isApiError } from '@moss-api/shared/http';
import { toListQuery } from '@moss-api/shared/http';
import { MossSessionService } from '@moss-pages/shared/auth';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { CONTACTS_INITIAL_FILTERS } from '../data/contacts-state.data';
import { CONTACTS_STATE_SCOPE } from '../data/contacts-state-scope.data';
import { contactsFilterPart } from '../functions/contacts-filter-part';
import { toContactDraft } from '../functions/to-contact-draft';
import { ContactsLoad } from '../types/contacts-load.interface';
import { ContactsFiltersPatch } from '../types/contacts-filters-patch.type';

@Injectable()
export class ContactsService {
  private contactsApiService = inject(ContactsApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private mossSessionService = inject(MossSessionService);
  private toastService = inject(TxToastService);

  private deletedToast = translateSignal('toasts.deleted', {}, CONTACTS_STATE_SCOPE);
  private assignedToast = translateSignal('toasts.assigned', {}, CONTACTS_STATE_SCOPE);
  private createdToast = translateSignal('toasts.created', {}, CONTACTS_STATE_SCOPE);
  private savedToast = translateSignal('toasts.saved', {}, CONTACTS_STATE_SCOPE);
  private bulkUpdatedToast = translateSignal('toasts.bulkUpdated', {}, CONTACTS_STATE_SCOPE);
  private bulkDeletedToast = translateSignal('toasts.bulkDeleted', {}, CONTACTS_STATE_SCOPE);

  readonly filters = txFilterState({
    key: 'moss.contacts.filters',
    initial: CONTACTS_INITIAL_FILTERS,
    url: true,
  });

  private readonly query = computed(() => this.filters.value(), { equal: isSameValue });

  readonly contacts = rxResource({
    params: () => this.query(),
    stream: ({ params }) =>
      this.contactsApiService
        .listContacts(params)
        .pipe(map((page): ContactsLoad => ({ query: params, page }))),
  });

  private readonly lastLoad = linkedSignal<ContactsLoad | undefined, ContactsLoad | undefined>({
    source: () => (this.contacts.hasValue() ? this.contacts.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly contactsPage = computed(() => this.lastLoad()?.page);
  readonly isFiltering = computed(() => {
    const loaded = this.lastLoad()?.query;
    return (
      this.contacts.isLoading() &&
      (!loaded || !isSameValue(contactsFilterPart(loaded), contactsFilterPart(this.query())))
    );
  });

  readonly owners = rxResource({
    stream: () => this.contactsApiService.listContactOwners(),
  });

  readonly first = computed(() =>
    pageToFirst(this.filters.value().page - 1, this.filters.value().limit),
  );
  readonly total = computed(() => this.contactsPage()?.total ?? 0);
  readonly deletingId = signal<string | null>(null);
  readonly assigningId = signal<string | null>(null);
  readonly currentUserId = computed(() => this.mossSessionService.user()?.id ?? null);
  readonly isSaving = signal(false);
  readonly isBulkSaving = signal(false);
  readonly selection = signal<Contact[]>([]);
  readonly fieldErrors = signal<Record<string, string>>({});

  contactResource(id: Signal<string | undefined>): ResourceRef<Contact | undefined> {
    return rxResource({
      params: () => id(),
      stream: ({ params }) => this.contactsApiService.getContact(params),
    });
  }

  updateFilters(patch: ContactsFiltersPatch): void {
    this.selection.set([]);
    this.filters.patch({ ...patch, page: 1 });
  }

  changeSelection(selection: Contact[]): void {
    this.selection.set(selection);
  }

  retryFailedContacts(): void {
    if (this.contacts.error()) {
      this.contacts.reload();
    }
  }

  clearSelection(): void {
    this.selection.set([]);
  }

  exportContacts(): Promise<Contact[]> {
    return firstValueFrom(this.contactsApiService.exportContacts(this.query()));
  }

  updateSelectedContacts(patch: ContactsBulkPatch): Observable<Contact[]> {
    this.isBulkSaving.set(true);
    const ids = this.selection().map((contact) => contact.id);
    return this.contactsApiService.updateContacts({ ids, ...patch }).pipe(
      tap(() => {
        this.toastService.success(this.bulkUpdatedToast());
        this.selection.set([]);
        this.contacts.reload();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isBulkSaving.set(false)),
    );
  }

  deleteSelectedContacts(): Observable<void> {
    this.isBulkSaving.set(true);
    const ids = this.selection().map((contact) => contact.id);
    return this.contactsApiService.deleteContacts(ids).pipe(
      tap(() => {
        this.toastService.success(this.bulkDeletedToast());
        this.selection.set([]);
        this.contacts.reload();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isBulkSaving.set(false)),
    );
  }

  changePage(event: TxTableLazyLoadEvent): void {
    this.filters.patch(toListQuery(event));
  }

  resetFilters(): void {
    this.selection.set([]);
    this.filters.reset();
  }

  saveContact(draft: ContactDraft, id?: string): Observable<Contact> {
    this.isSaving.set(true);
    this.fieldErrors.set({});
    const request = id
      ? this.contactsApiService.updateContact(id, draft)
      : this.contactsApiService.createContact(draft);
    return request.pipe(
      tap(() => {
        this.toastService.success(id ? this.savedToast() : this.createdToast());
        this.contacts.reload();
      }),
      catchError((error: unknown) => {
        if (isApiError(error)) {
          this.fieldErrors.set(error.fieldErrors);
        }
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSaving.set(false)),
    );
  }

  clearFieldErrors(): void {
    this.fieldErrors.set({});
  }

  assignContactToMe(contact: Contact): Observable<Contact> {
    const ownerId = this.currentUserId();
    if (!ownerId) {
      return EMPTY;
    }
    this.assigningId.set(contact.id);
    return this.contactsApiService
      .updateContact(contact.id, toContactDraft(contact, { ownerId }))
      .pipe(
        tap(() => {
          this.toastService.success(this.assignedToast());
          this.contacts.reload();
        }),
        catchError((error: unknown) => {
          this.apiErrorsService.toast(error);
          return EMPTY;
        }),
        finalize(() => this.assigningId.set(null)),
      );
  }

  deleteContact(id: string): Observable<void> {
    this.deletingId.set(id);
    return this.contactsApiService.deleteContact(id).pipe(
      tap(() => {
        this.toastService.success(this.deletedToast());
        this.contacts.reload();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.deletingId.set(null)),
    );
  }
}
