import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { ProductsApiService } from '../api/products-api.service';
import { ProductsHttpApiService } from '../api/products-http-api.service';
import { ProductsMockApiService } from '../api/products-mock-api.service';

export function provideProductsApi(mode: ApiMode): Provider {
  return {
    provide: ProductsApiService,
    useExisting: mode === 'http' ? ProductsHttpApiService : ProductsMockApiService,
  };
}
