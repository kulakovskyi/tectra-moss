import { CompaniesFilters } from '../types/companies-filters.interface';

export const COMPANIES_PAGE_SIZE = 10;

export const COMPANIES_PAGE_SIZES = [10, 20, 30];

export const COMPANIES_INITIAL_FILTERS: CompaniesFilters = {
  page: 1,
  limit: COMPANIES_PAGE_SIZE,
  sortField: 'name',
  sortOrder: 'asc',
  search: '',
  industry: null,
  country: null,
  layout: 'grid',
};

export const COMPANY_COUNTRIES: readonly string[] = [
  'AU',
  'CA',
  'CH',
  'DE',
  'DK',
  'ES',
  'FI',
  'FR',
  'GB',
  'IE',
  'IT',
  'JP',
  'NL',
  'NO',
  'NZ',
  'PL',
  'PT',
  'SE',
  'UA',
  'US',
];

export const COMPANIES_SKELETON_CARDS: readonly number[] = Array.from(
  { length: COMPANIES_PAGE_SIZE },
  (_, index) => index,
);
