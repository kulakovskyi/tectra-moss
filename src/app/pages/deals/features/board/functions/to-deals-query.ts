import { DealsBoardQuery, DealsQuery } from '@moss-api/deals';
import { DealsFilters } from '../types/deals-filters.interface';

export function toDealsQuery(filters: DealsFilters): DealsQuery {
  return {
    page: filters.page,
    limit: filters.limit,
    sortField: filters.sortField,
    sortOrder: filters.sortOrder,
    search: filters.search,
    ownerId: filters.ownerId,
  };
}

export function toDealsBoardQuery(filters: DealsFilters): DealsBoardQuery {
  return { search: filters.search, ownerId: filters.ownerId };
}
