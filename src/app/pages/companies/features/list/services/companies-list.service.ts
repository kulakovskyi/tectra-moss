import { Injectable, computed, inject, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { TxDataViewLayout, TxDataViewLazyLoadEvent } from '@tectra-ng/ui/data-view';
import { pageToFirst } from '@tectra-ng/ui/paginator';
import { isSameValue, txFilterState } from '@tectra-ng/utils/filter-state';
import { CompaniesApiService, Company, CompanyIndustry } from '@moss-api/companies';
import { ListPage } from '@moss-api/shared/http';
import { COMPANIES_INITIAL_FILTERS } from '../data/companies-list.data';
import { toCompaniesPage } from '../functions/to-companies-page';
import { toCompaniesQuery } from '../functions/to-companies-query';

@Injectable()
export class CompaniesListService {
  private companiesApiService = inject(CompaniesApiService);

  readonly filters = txFilterState({
    key: 'moss.companies.filters',
    initial: COMPANIES_INITIAL_FILTERS,
    url: true,
  });

  private readonly query = computed(() => toCompaniesQuery(this.filters.value()), {
    equal: isSameValue,
  });

  readonly companies = rxResource({
    params: () => this.query(),
    stream: ({ params }) => this.companiesApiService.listCompanies(params),
  });

  readonly companiesPage = linkedSignal<
    ListPage<Company> | undefined,
    ListPage<Company> | undefined
  >({
    source: () => (this.companies.hasValue() ? this.companies.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly total = computed(() => this.companiesPage()?.total ?? 0);
  readonly first = computed(() =>
    pageToFirst(this.filters.value().page - 1, this.filters.value().limit),
  );
  readonly hasFilters = computed(() => {
    const filters = this.filters.value();
    return !!filters.search || !!filters.industry || !!filters.country;
  });

  changeSearch(search: string): void {
    this.filters.patch({ search: search.trim(), page: 1 });
  }

  changeIndustry(industry: CompanyIndustry | null): void {
    this.filters.patch({ industry, page: 1 });
  }

  changeCountry(country: string | null): void {
    this.filters.patch({ country, page: 1 });
  }

  changeLayout(layout: TxDataViewLayout): void {
    this.filters.patch({ layout });
  }

  changePage(event: TxDataViewLazyLoadEvent): void {
    this.filters.patch(toCompaniesPage(event));
  }

  resetFilters(): void {
    this.filters.patch({ search: '', industry: null, country: null, page: 1 });
  }

  reloadCompanies(): void {
    this.companies.reload();
  }
}
