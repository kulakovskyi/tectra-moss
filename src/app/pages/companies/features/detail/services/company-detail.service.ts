import { Injectable, computed, inject, signal } from '@angular/core';
import { rxResource, toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute } from '@angular/router';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, map, tap } from 'rxjs';
import {
  CompaniesApiService,
  Company,
  CompanyDraft,
  CompanyNote,
  CompanyNoteDraft,
} from '@moss-api/companies';
import { ContactsApiService } from '@moss-api/contacts';
import { DealsApiService } from '@moss-api/deals';
import { isApiError } from '@moss-api/shared/http';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { COMPANY_DETAIL_SCOPE } from '../data/company-detail-scope.data';
import { COMPANY_CLOSED_STAGES, COMPANY_CONTACTS_QUERY } from '../data/company-detail.data';

@Injectable()
export class CompanyDetailService {
  private companiesApiService = inject(CompaniesApiService);
  private contactsApiService = inject(ContactsApiService);
  private dealsApiService = inject(DealsApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private factsSavedToast = translateSignal('toasts.factsSaved', {}, COMPANY_DETAIL_SCOPE);
  private noteAddedToast = translateSignal('toasts.noteAdded', {}, COMPANY_DETAIL_SCOPE);
  private noteDeletedToast = translateSignal('toasts.noteDeleted', {}, COMPANY_DETAIL_SCOPE);

  private readonly companyId = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params) => params.get('id') ?? undefined)),
    { initialValue: undefined },
  );

  readonly company = rxResource({
    params: () => this.companyId(),
    stream: ({ params }) => this.companiesApiService.getCompany(params),
  });

  readonly companyValue = computed(() =>
    this.company.hasValue() ? this.company.value() : undefined,
  );

  private readonly companyName = computed(() => this.companyValue()?.name);

  readonly contacts = rxResource({
    params: () => this.companyName(),
    stream: ({ params }) =>
      this.contactsApiService
        .listContacts({ ...COMPANY_CONTACTS_QUERY, search: params })
        .pipe(map((page) => page.items.filter((contact) => contact.company === params))),
  });

  readonly deals = rxResource({
    params: () => this.companyId(),
    stream: ({ params }) => this.dealsApiService.listCompanyDeals(params),
  });

  readonly notes = rxResource({
    params: () => this.companyId(),
    stream: ({ params }) => this.companiesApiService.listCompanyNotes(params),
  });

  readonly contactItems = computed(() =>
    this.contacts.hasValue() ? this.contacts.value() : undefined,
  );
  readonly dealItems = computed(() => (this.deals.hasValue() ? this.deals.value() : undefined));
  readonly noteItems = computed(() => (this.notes.hasValue() ? this.notes.value() : undefined));
  readonly openDeals = computed(() =>
    (this.dealItems() ?? []).filter((deal) => !COMPANY_CLOSED_STAGES.includes(deal.stage)),
  );
  readonly openPipeline = computed(() =>
    this.openDeals().reduce((sum, deal) => sum + deal.amount, 0),
  );
  readonly nextDeal = computed(() =>
    [...this.openDeals()].sort((a, b) => a.closeDate.localeCompare(b.closeDate)).at(0),
  );

  readonly isSavingFacts = signal(false);
  readonly factsErrors = signal<Record<string, string>>({});
  readonly isSavingNote = signal(false);
  readonly deletingNoteId = signal<string | null>(null);

  saveCompanyFacts(draft: CompanyDraft): Observable<Company> {
    const companyId = this.companyId();
    if (!companyId) {
      return EMPTY;
    }
    this.isSavingFacts.set(true);
    this.factsErrors.set({});
    return this.companiesApiService.updateCompany(companyId, draft).pipe(
      tap((company) => {
        this.company.set(company);
        this.txToastService.success(this.factsSavedToast());
      }),
      catchError((error: unknown) => {
        if (isApiError(error)) {
          this.factsErrors.set(error.fieldErrors);
        }
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSavingFacts.set(false)),
    );
  }

  clearFactsErrors(): void {
    this.factsErrors.set({});
  }

  addCompanyNote(draft: CompanyNoteDraft): Observable<CompanyNote> {
    const companyId = this.companyId();
    if (!companyId) {
      return EMPTY;
    }
    this.isSavingNote.set(true);
    return this.companiesApiService.createCompanyNote(companyId, draft).pipe(
      tap((note) => {
        this.notes.update((notes) => [note, ...(notes ?? [])]);
        this.txToastService.success(this.noteAddedToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSavingNote.set(false)),
    );
  }

  deleteCompanyNote(note: CompanyNote): Observable<void> {
    this.deletingNoteId.set(note.id);
    return this.companiesApiService.deleteCompanyNote(note.companyId, note.id).pipe(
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

  reloadCompany(): void {
    this.company.reload();
  }

  reloadContacts(): void {
    this.contacts.reload();
  }

  reloadDeals(): void {
    this.deals.reload();
  }

  reloadNotes(): void {
    this.notes.reload();
  }
}
