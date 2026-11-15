import { TxTableLazyLoadEvent } from '@tectra-ng/ui/table';
import { ListQuery } from '../types/list-query.interface';

export function toListQuery(
  event: TxTableLazyLoadEvent,
): Pick<ListQuery, 'page' | 'limit' | 'sortField' | 'sortOrder'> {
  return {
    page: event.rows ? Math.floor(event.first / event.rows) + 1 : 1,
    limit: event.rows,
    sortField: event.sortField,
    sortOrder: event.sortOrder,
  };
}
