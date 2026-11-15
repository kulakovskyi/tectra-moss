import { TxTagListItem } from '@tectra-ng/ui/tag';
import { ProductBilling, ProductCategory, ProductStatus } from '@moss-api/products';
import { PriceListRowKind } from './price-list-row-kind.enum';

export interface PriceListRow {
  id: string;
  kind: PriceListRowKind;
  category: ProductCategory;
  productId: string;
  name: string;
  sku: string;
  price: number | null;
  currency: string;
  billing: ProductBilling | null;
  status: ProductStatus | null;
  tags: TxTagListItem[];
  count: number;
  updatedAt: string | null;
}
