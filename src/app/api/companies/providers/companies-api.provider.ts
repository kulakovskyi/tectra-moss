import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { CompaniesApiService } from '../api/companies-api.service';
import { CompaniesHttpApiService } from '../api/companies-http-api.service';
import { CompaniesMockApiService } from '../api/companies-mock-api.service';

export function provideCompaniesApi(mode: ApiMode): Provider {
  return {
    provide: CompaniesApiService,
    useExisting: mode === 'http' ? CompaniesHttpApiService : CompaniesMockApiService,
  };
}
