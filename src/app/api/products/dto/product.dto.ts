import { ListQuery } from '@moss-api/shared/http';
import { ProductBilling } from './product-billing.enum';
import { ProductCategory } from './product-category.enum';
import { ProductStatus } from './product-status.enum';

export interface ProductPlan {
  id: string;
  name: string;
  sku: string;
  price: number;
  billing: ProductBilling;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  sku: string;
  description: string;
  price: number;
  currency: string;
  billing: ProductBilling;
  status: ProductStatus;
  tags: string[];
  images: string[];
  plans: ProductPlan[];
  updatedAt: string;
}

export interface ProductPlanDraft {
  id: string;
  name: string;
  price: number;
}

export interface ProductDraft {
  name: string;
  sku: string;
  description: string;
  price: number;
  billing: ProductBilling;
  status: ProductStatus;
  tags: string[];
  plans: ProductPlanDraft[];
}

export interface ProductGroup {
  category: ProductCategory;
  products: Product[];
}

export interface ProductsQuery extends ListQuery {
  tags: string[];
}
