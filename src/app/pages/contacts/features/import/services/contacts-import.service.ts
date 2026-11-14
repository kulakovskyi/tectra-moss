import { Injectable, computed, inject, signal } from '@angular/core';
import { poll } from '@tectra-ng/utils/polling';
import { EMPTY, Observable, catchError, finalize, from, map, switchMap, tap } from 'rxjs';
import { ContactsApiService, ContactsImportJob, ContactsImportStatus } from '@moss-api/contacts';
import { ContactsService } from '@moss-pages/contacts/shared/contacts-state';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import {
  CONTACTS_IMPORT_POLL_DELAY,
  CONTACTS_IMPORT_REQUIRED,
  CONTACTS_IMPORT_STEPS,
} from '../data/contacts-import.data';
import { guessMapping } from '../functions/guess-mapping';
import { parseCsv } from '../functions/parse-csv';
import { toImportRow } from '../functions/to-import-row';
import { toPreviewRows } from '../functions/to-preview-rows';
import { ColumnMapping } from '../types/column-mapping.type';
import { ContactsImportField } from '../types/contacts-import-field.enum';
import { ContactsImportStep } from '../types/contacts-import-step.enum';
import { CsvTable } from '../types/csv-table.interface';

@Injectable()
export class ContactsImportService {
  private contactsApiService = inject(ContactsApiService);
  private contactsService = inject(ContactsService);
  private apiErrorsService = inject(ApiErrorsService);

  readonly step = signal<ContactsImportStep>(ContactsImportStep.Upload);
  readonly fileName = signal<string | null>(null);
  readonly table = signal<CsvTable | null>(null);
  readonly mapping = signal<ColumnMapping>(guessMapping([]));
  readonly job = signal<ContactsImportJob | null>(null);
  readonly isStarting = signal(false);
  readonly fileError = signal<string | null>(null);

  readonly stepIndex = computed(() => CONTACTS_IMPORT_STEPS.indexOf(this.step()));
  readonly previewRows = computed(() => {
    const table = this.table();
    return table ? toPreviewRows(table, this.mapping()) : [];
  });
  readonly validRows = computed(() => this.previewRows().filter((row) => !row.problem));
  readonly checkRows = computed(() => [
    ...this.previewRows().filter((row) => row.problem),
    ...this.validRows(),
  ]);
  readonly missingFields = computed(() =>
    CONTACTS_IMPORT_REQUIRED.filter((field) => this.mapping()[field] === null),
  );
  readonly isDone = computed(() => this.job()?.status === ContactsImportStatus.Done);

  readContactsFile(file: File): Observable<CsvTable> {
    return from(file.text()).pipe(
      map((text) => parseCsv(text)),
      tap((table) => {
        this.fileName.set(file.name);
        this.table.set(table.rows.length ? table : null);
        this.mapping.set(guessMapping(table.headers));
        this.fileError.set(table.rows.length ? null : 'empty');
      }),
      catchError(() => {
        this.clearContactsFile();
        this.fileError.set('unreadable');
        return EMPTY;
      }),
    );
  }

  requireContactsFile(): void {
    this.fileError.update((error) => error ?? 'required');
  }

  clearContactsFile(): void {
    this.fileError.set(null);
    this.fileName.set(null);
    this.table.set(null);
    this.mapping.set(guessMapping([]));
  }

  mapImportField(field: ContactsImportField, column: number | null): void {
    this.mapping.update((mapping) => ({ ...mapping, [field]: column }));
  }

  goToImportStep(step: ContactsImportStep): void {
    this.step.set(step);
  }

  startContactsImport(): Observable<ContactsImportJob> {
    const rows = this.validRows().map(toImportRow);
    this.isStarting.set(true);
    return this.contactsApiService.startContactsImport(rows).pipe(
      tap((job) => {
        this.job.set(job);
        this.step.set(ContactsImportStep.Import);
      }),
      finalize(() => this.isStarting.set(false)),
      switchMap((job) =>
        poll({
          initial: job,
          request: () => this.contactsApiService.getContactsImport(job.id),
          isActive: (current) => current.status === ContactsImportStatus.Running,
          delay: CONTACTS_IMPORT_POLL_DELAY,
        }),
      ),
      tap((job) => {
        this.job.set(job);
        if (job.status === ContactsImportStatus.Done) {
          this.contactsService.contacts.reload();
        }
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
    );
  }

  restartContactsImport(): void {
    this.clearContactsFile();
    this.job.set(null);
    this.step.set(ContactsImportStep.Upload);
  }
}
