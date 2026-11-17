import { firstToPage } from '@tectra-ng/utils/pagination';
import { TxDataViewLazyLoadEvent } from '@tectra-ng/ui/data-view';
import { CompaniesFilters } from '../types/companies-filters.interface';

export function toCompaniesPage(
  event: TxDataViewLazyLoadEvent,
): Pick<CompaniesFilters, 'page' | 'limit'> {
  return {
    page: firstToPage(event.first, event.rows) + 1,
    limit: event.rows,
  };
}
