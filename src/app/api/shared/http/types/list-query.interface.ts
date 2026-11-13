import { TxSortOrder } from '@tectra-ng/ui/table';

export interface ListQuery {
  page: number;
  limit: number;
  sortField: string | null;
  sortOrder: TxSortOrder;
  search: string;
}
