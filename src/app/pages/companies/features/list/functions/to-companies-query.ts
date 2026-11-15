import { CompaniesQuery } from '@moss-api/companies';
import { CompaniesFilters } from '../types/companies-filters.interface';

export function toCompaniesQuery(filters: CompaniesFilters): CompaniesQuery {
  return {
    page: filters.page,
    limit: filters.limit,
    sortField: filters.sortField,
    sortOrder: filters.sortOrder,
    search: filters.search,
    industry: filters.industry,
    country: filters.country,
  };
}
