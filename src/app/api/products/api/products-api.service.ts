import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { Product, ProductDraft, ProductGroup, ProductsQuery } from '../dto/product.dto';

export abstract class ProductsApiService {
  abstract listProductGroups(query: ProductsQuery): Observable<ListPage<ProductGroup>>;
  abstract listProductTags(): Observable<string[]>;
  abstract getProduct(id: string): Observable<Product>;
  abstract listRelatedProducts(id: string): Observable<Product[]>;
  abstract updateProduct(id: string, draft: ProductDraft): Observable<Product>;
}
