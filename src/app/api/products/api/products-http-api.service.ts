import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { ProductsApiService } from './products-api.service';
import { Product, ProductDraft, ProductGroup, ProductsQuery } from '../dto/product.dto';

@Injectable({ providedIn: 'root' })
export class ProductsHttpApiService extends ProductsApiService {
  private httpClient = inject(HttpClient);
  private route = 'products';

  listProductGroups(query: ProductsQuery): Observable<ListPage<ProductGroup>> {
    return this.httpClient
      .get<ListPage<ProductGroup>>(`${this.route}/groups`, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  listProductTags(): Observable<string[]> {
    return this.httpClient.get<string[]>(`${this.route}/tags`).pipe(retryHttpReads());
  }

  getProduct(id: string): Observable<Product> {
    return this.httpClient.get<Product>(`${this.route}/${id}`).pipe(retryHttpReads());
  }

  listRelatedProducts(id: string): Observable<Product[]> {
    return this.httpClient.get<Product[]>(`${this.route}/${id}/related`).pipe(retryHttpReads());
  }

  updateProduct(id: string, draft: ProductDraft): Observable<Product> {
    return this.httpClient.put<Product>(`${this.route}/${id}`, draft);
  }
}
