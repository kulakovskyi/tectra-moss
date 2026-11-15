import { provideTranslocoScope } from '@jsverse/transloco';
import { PRODUCTS_LIST_SCOPE } from '../data/products-list-scope.data';

export function provideProductsListScope() {
  return provideTranslocoScope(PRODUCTS_LIST_SCOPE);
}
