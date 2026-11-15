import { TxTableColumn } from '@tectra-ng/ui/table';
import { ProductsQuery } from '@moss-api/products';
import { ProductsColumn } from '../types/products-column.enum';

export const PRODUCTS_PAGE_SIZE = 10;

export const PRODUCTS_INITIAL_FILTERS: ProductsQuery = {
  page: 1,
  limit: PRODUCTS_PAGE_SIZE,
  sortField: null,
  sortOrder: null,
  search: '',
  tags: [],
};

export const PRODUCTS_COLUMNS: readonly TxTableColumn[] = [
  { field: ProductsColumn.Name, cardTitle: true, width: '19rem', minWidth: '16rem' },
  { field: ProductsColumn.Sku, width: '7rem', minWidth: '7rem' },
  { field: ProductsColumn.Tags, width: '12rem', minWidth: '10rem' },
  { field: ProductsColumn.Price, sortable: true, align: 'end', width: '7rem', minWidth: '7rem' },
  { field: ProductsColumn.Billing, width: '7.5rem', minWidth: '7rem' },
  { field: ProductsColumn.Status, width: '8rem', minWidth: '7rem' },
  { field: ProductsColumn.UpdatedAt, sortable: true, width: '8rem', minWidth: '7rem' },
];

export const PRODUCTS_SKELETON_COLUMNS = 7;
