import { ProductCategory } from '@moss-api/products';

export interface QuoteItem {
  id: string;
  productId: string;
  category: ProductCategory;
  label: string;
  price: number;
}
