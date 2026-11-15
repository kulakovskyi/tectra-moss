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
import { CompaniesApiService } from './companies-api.service';
import {
  CompaniesQuery,
  Company,
  CompanyDraft,
  CompanyOption,
  CompanyOwner,
} from '../dto/company.dto';
import { CompanyNote, CompanyNoteDraft } from '../dto/company-note.dto';
import {
  COMPANY_OWNERS,
  createCompaniesFixtures,
  createCompanyNotesFixtures,
} from '../data/companies-fixtures.data';

@Injectable({ providedIn: 'root' })
export class CompaniesMockApiService extends CompaniesApiService {
  private mockBackendService = inject(MockBackendService);
  private sessionTokenService = inject(SessionTokenService);
  private readonly companies = signal<Company[]>(createCompaniesFixtures());
  private readonly notes = signal<CompanyNote[]>(createCompanyNotesFixtures());

  listCompanies(query: CompaniesQuery): Observable<ListPage<Company>> {
    return this.mockBackendService.respond(() =>
      mockListPage(this.mockBackendService.visibleRows(this.companies()), query, {
        searchIn: ['name', 'city', 'website'],
        filter: (company) =>
          (!query.industry || company.industry === query.industry) &&
          (!query.country || company.country === query.country.toUpperCase()),
      }),
    );
  }

  listCompanyOptions(): Observable<CompanyOption[]> {
    return this.mockBackendService.respond(() =>
      this.mockBackendService
        .visibleRows(this.companies())
        .map((company) => ({ id: company.id, name: company.name }))
        .sort((a, b) => a.name.localeCompare(b.name)),
    );
  }

  getCompany(id: string): Observable<Company> {
    return this.mockBackendService.respond(() => this.findCompany(id));
  }

  updateCompany(id: string, draft: CompanyDraft): Observable<Company> {
    return this.mockBackendService.respond(() => {
      const current = this.findCompany(id);
      const billingEmail = draft.billingEmail.trim().toLowerCase();
      if (billingEmail && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(billingEmail)) {
        throw validationError({ billingEmail: 'invalid' });
      }
      const company: Company = {
        ...current,
        ...draft,
        country: draft.country.toUpperCase(),
        website: draft.website.trim(),
        city: draft.city.trim(),
        address: draft.address.trim(),
        billingEmail,
        taxId: draft.taxId.trim(),
      };
      this.companies.update((companies) =>
        companies.map((item) => (item.id === id ? company : item)),
      );
      return company;
    });
  }

  listCompanyNotes(companyId: string): Observable<CompanyNote[]> {
    return this.mockBackendService.respond(() => {
      this.findCompany(companyId);
      return this.notes()
        .filter((note) => note.companyId === companyId)
        .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
    });
  }

  createCompanyNote(companyId: string, draft: CompanyNoteDraft): Observable<CompanyNote> {
    return this.mockBackendService.respond(() => {
      this.findCompany(companyId);
      const text = draft.text.trim();
      if (!text) {
        throw validationError({ text: 'required' });
      }
      const note: CompanyNote = {
        id: this.mockBackendService.nextId('company-note'),
        companyId,
        author: this.currentOwner(),
        text,
        createdAt: this.mockBackendService.now(),
      };
      this.notes.update((notes) => [note, ...notes]);
      return note;
    });
  }

  deleteCompanyNote(companyId: string, noteId: string): Observable<void> {
    return this.mockBackendService.respond(() => {
      if (!this.notes().some((note) => note.id === noteId && note.companyId === companyId)) {
        throw notFoundError();
      }
      this.notes.update((notes) => notes.filter((note) => note.id !== noteId));
    });
  }

  private currentOwner(): CompanyOwner {
    const userId = this.sessionTokenService.value()?.replace('mock.', '');
    const owner = COMPANY_OWNERS.find((item) => item.id === userId);
    if (!owner) {
      throw unauthorizedError();
    }
    return owner;
  }

  private findCompany(id: string): Company {
    const company = this.companies().find((item) => item.id === id);
    if (!company) {
      throw notFoundError();
    }
    return company;
  }
}
