import { Injectable, computed, inject, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { translateSignal } from '@jsverse/transloco';
import { TxGalleriaImage } from '@tectra-ng/ui/galleria';
import { TxMentionItem } from '@tectra-ng/ui/mention-textarea';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, map, of, tap } from 'rxjs';
import { ContactFile, ContactNote, ContactNoteDraft, ContactsApiService } from '@moss-api/contacts';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { CONTACT_DETAIL_SCOPE } from '../data/contact-detail-scope.data';

@Injectable()
export class ContactDetailService {
  private contactsApiService = inject(ContactsApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private noteAddedToast = translateSignal('toasts.noteAdded', {}, CONTACT_DETAIL_SCOPE);
  private noteDeletedToast = translateSignal('toasts.noteDeleted', {}, CONTACT_DETAIL_SCOPE);
  private filesUploadedToast = translateSignal('toasts.filesUploaded', {}, CONTACT_DETAIL_SCOPE);
  private fileDeletedToast = translateSignal('toasts.fileDeleted', {}, CONTACT_DETAIL_SCOPE);

  private readonly contactId = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params) => params.get('id') ?? undefined)),
    { initialValue: undefined },
  );

  readonly activity = rxResource({
    params: () => this.contactId(),
    stream: ({ params }) => this.contactsApiService.listContactActivity(params),
  });

  readonly deals = rxResource({
    params: () => this.contactId(),
    stream: ({ params }) => this.contactsApiService.listContactDeals(params),
  });

  readonly notes = rxResource({
    params: () => this.contactId(),
    stream: ({ params }) => this.contactsApiService.listContactNotes(params),
  });

  readonly files = rxResource({
    params: () => this.contactId(),
    stream: ({ params }) => this.contactsApiService.listContactFiles(params),
  });

  readonly people = rxResource({
    stream: () =>
      this.contactsApiService
        .listContactOwners()
        .pipe(
          map((owners): TxMentionItem[] =>
            owners.map((owner) => ({ label: owner.name, value: owner.id })),
          ),
        ),
  });

  readonly activityItems = computed(() =>
    this.activity.hasValue() ? this.activity.value() : undefined,
  );
  readonly dealItems = computed(() => (this.deals.hasValue() ? this.deals.value() : undefined));
  readonly noteItems = computed(() => (this.notes.hasValue() ? this.notes.value() : undefined));
  readonly fileItems = computed(() => (this.files.hasValue() ? this.files.value() : undefined));
  readonly peopleItems = computed(() => (this.people.hasValue() ? this.people.value() : []));

  readonly images = computed<TxGalleriaImage[]>(() =>
    (this.fileItems() ?? [])
      .filter((file) => file.type.startsWith('image/'))
      .map((file) => ({ src: file.url, alt: file.name, title: file.name })),
  );

  readonly isSavingNote = signal(false);
  readonly deletingNoteId = signal<string | null>(null);
  readonly isUploading = signal(false);
  readonly deletingFileId = signal<string | null>(null);

  addContactNote(draft: ContactNoteDraft): Observable<ContactNote> {
    const contactId = this.contactId();
    if (!contactId) {
      return EMPTY;
    }
    this.isSavingNote.set(true);
    return this.contactsApiService.createContactNote(contactId, draft).pipe(
      tap((note) => {
        this.notes.update((notes) => [note, ...(notes ?? [])]);
        this.activity.reload();
        this.txToastService.success(this.noteAddedToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSavingNote.set(false)),
    );
  }

  deleteContactNote(note: ContactNote): Observable<void> {
    this.deletingNoteId.set(note.id);
    return this.contactsApiService.deleteContactNote(note.contactId, note.id).pipe(
      tap(() => {
        this.notes.update((notes) => notes?.filter((item) => item.id !== note.id));
        this.txToastService.success(this.noteDeletedToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.deletingNoteId.set(null)),
    );
  }

  uploadContactFiles(files: File[]): Observable<ContactFile[] | null> {
    const contactId = this.contactId();
    if (!contactId || !files.length) {
      return of(null);
    }
    this.isUploading.set(true);
    return this.contactsApiService.uploadContactFiles(contactId, files).pipe(
      tap((uploaded) => {
        this.files.update((current) => [...uploaded, ...(current ?? [])]);
        this.activity.reload();
        this.txToastService.success(this.filesUploadedToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return of(null);
      }),
      finalize(() => this.isUploading.set(false)),
    );
  }

  deleteContactFile(file: ContactFile): Observable<void> {
    this.deletingFileId.set(file.id);
    return this.contactsApiService.deleteContactFile(file.contactId, file.id).pipe(
      tap(() => {
        this.files.update((files) => files?.filter((item) => item.id !== file.id));
        this.txToastService.success(this.fileDeletedToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.deletingFileId.set(null)),
    );
  }
}
