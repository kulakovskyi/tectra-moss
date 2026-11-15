import { TxDataViewLazyLoadEvent } from '@tectra-ng/ui/data-view';
import { CompaniesFilters } from '../types/companies-filters.interface';

export function toCompaniesPage(
  event: TxDataViewLazyLoadEvent,
): Pick<CompaniesFilters, 'page' | 'limit'> {
  return {
    page: event.rows ? Math.floor(event.first / event.rows) + 1 : 1,
    limit: event.rows,
  };
}
