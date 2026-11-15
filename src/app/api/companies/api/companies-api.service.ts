import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { CompaniesQuery, Company, CompanyDraft, CompanyOption } from '../dto/company.dto';
import { CompanyNote, CompanyNoteDraft } from '../dto/company-note.dto';

export abstract class CompaniesApiService {
  abstract listCompanies(query: CompaniesQuery): Observable<ListPage<Company>>;
  abstract listCompanyOptions(): Observable<CompanyOption[]>;
  abstract getCompany(id: string): Observable<Company>;
  abstract updateCompany(id: string, draft: CompanyDraft): Observable<Company>;
  abstract listCompanyNotes(companyId: string): Observable<CompanyNote[]>;
  abstract createCompanyNote(companyId: string, draft: CompanyNoteDraft): Observable<CompanyNote>;
  abstract deleteCompanyNote(companyId: string, noteId: string): Observable<void>;
}
