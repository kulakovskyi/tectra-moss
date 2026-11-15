import { provideTranslocoScope } from '@jsverse/transloco';
import { PRODUCT_DETAIL_SCOPE } from '../data/product-detail-scope.data';

export function provideProductDetailScope() {
  return provideTranslocoScope(PRODUCT_DETAIL_SCOPE);
}
