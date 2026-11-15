import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { CompaniesApiService } from './companies-api.service';
import { CompaniesQuery, Company, CompanyDraft, CompanyOption } from '../dto/company.dto';
import { CompanyNote, CompanyNoteDraft } from '../dto/company-note.dto';

@Injectable({ providedIn: 'root' })
export class CompaniesHttpApiService extends CompaniesApiService {
  private httpClient = inject(HttpClient);
  private route = 'companies';

  listCompanies(query: CompaniesQuery): Observable<ListPage<Company>> {
    return this.httpClient
      .get<ListPage<Company>>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  listCompanyOptions(): Observable<CompanyOption[]> {
    return this.httpClient.get<CompanyOption[]>(`${this.route}/options`).pipe(retryHttpReads());
  }

  getCompany(id: string): Observable<Company> {
    return this.httpClient.get<Company>(`${this.route}/${id}`).pipe(retryHttpReads());
  }

  updateCompany(id: string, draft: CompanyDraft): Observable<Company> {
    return this.httpClient.put<Company>(`${this.route}/${id}`, draft);
  }

  listCompanyNotes(companyId: string): Observable<CompanyNote[]> {
    return this.httpClient
      .get<CompanyNote[]>(`${this.route}/${companyId}/notes`)
      .pipe(retryHttpReads());
  }

  createCompanyNote(companyId: string, draft: CompanyNoteDraft): Observable<CompanyNote> {
    return this.httpClient.post<CompanyNote>(`${this.route}/${companyId}/notes`, draft);
  }

  deleteCompanyNote(companyId: string, noteId: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.route}/${companyId}/notes/${noteId}`);
  }
}
