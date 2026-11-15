import { TxIconName } from '@tectra-ng/icons';
import { TxPillTone } from '@tectra-ng/ui/pill';
import { ProductBilling, ProductCategory, ProductStatus } from '@moss-api/products';

export const PRODUCT_STATUS_TONES: Record<ProductStatus, TxPillTone> = {
  [ProductStatus.Active]: 'success',
  [ProductStatus.Draft]: 'warn',
  [ProductStatus.Retired]: 'neutral',
};

export const PRODUCT_CATEGORY_ICONS: Record<ProductCategory, TxIconName> = {
  [ProductCategory.Software]: 'desktop',
  [ProductCategory.Services]: 'briefcase',
  [ProductCategory.Hardware]: 'phone',
  [ProductCategory.AddOns]: 'plus-circle',
  [ProductCategory.Training]: 'book',
};

export const PRODUCT_STATUSES: readonly ProductStatus[] = Object.values(ProductStatus);

export const PRODUCT_BILLINGS: readonly ProductBilling[] = Object.values(ProductBilling);
