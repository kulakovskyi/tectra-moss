import { Injectable, inject, signal } from '@angular/core';
import { Observable } from 'rxjs';
import {
  ListPage,
  MockBackendService,
  notFoundError,
  validationError,
} from '@moss-api/shared/http';
import { ProductsApiService } from './products-api.service';
import { Product, ProductDraft, ProductGroup, ProductsQuery } from '../dto/product.dto';
import { ProductCategory } from '../dto/product-category.enum';
import { RELATED_PRODUCTS_LIMIT, createProductsFixtures } from '../data/products-fixtures.data';

@Injectable({ providedIn: 'root' })
export class ProductsMockApiService extends ProductsApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly products = signal<Product[]>(createProductsFixtures());

  listProductGroups(query: ProductsQuery): Observable<ListPage<ProductGroup>> {
    return this.mockBackendService.respond(() => {
      const search = query.search.trim().toLowerCase();
      const matched = this.mockBackendService
        .visibleRows(this.products())
        .filter(
          (product) =>
            (!query.tags.length || query.tags.some((tag) => product.tags.includes(tag))) &&
            (!search ||
              [product.name, product.sku, ...product.plans.flatMap((plan) => [plan.name, plan.sku])]
                .join(' ')
                .toLowerCase()
                .includes(search)),
        );
      const groups = Object.values(ProductCategory)
        .map((category) => ({
          category,
          products: matched.filter((product) => product.category === category),
        }))
        .filter((group) => group.products.length);
      const start = (query.page - 1) * query.limit;
      return { items: groups.slice(start, start + query.limit), total: groups.length };
    });
  }

  listProductTags(): Observable<string[]> {
    return this.mockBackendService.respond(() =>
      [
        ...new Set(
          this.mockBackendService.visibleRows(this.products()).flatMap((product) => product.tags),
        ),
      ].sort(),
    );
  }

  getProduct(id: string): Observable<Product> {
    return this.mockBackendService.respond(() => this.findProduct(id));
  }

  listRelatedProducts(id: string): Observable<Product[]> {
    return this.mockBackendService.respond(() => {
      const product = this.findProduct(id);
      const others = this.products().filter((item) => item.id !== id);
      return [
        ...others.filter((item) => item.category === product.category),
        ...others.filter((item) => item.category !== product.category),
      ].slice(0, RELATED_PRODUCTS_LIMIT);
    });
  }

  updateProduct(id: string, draft: ProductDraft): Observable<Product> {
    return this.mockBackendService.respond(() => {
      const current = this.findProduct(id);
      const sku = draft.sku.trim().toUpperCase();
      if (this.products().some((item) => item.id !== id && item.sku === sku)) {
        throw validationError({ sku: 'taken' });
      }
      if (draft.price <= 0) {
        throw validationError({ price: 'positive' });
      }
      const product: Product = {
        ...current,
        name: draft.name.trim(),
        sku,
        description: draft.description.trim(),
        price: draft.price,
        billing: draft.billing,
        status: draft.status,
        tags: [...new Set(draft.tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean))],
        plans: current.plans.map((plan) => {
          const change = draft.plans.find((item) => item.id === plan.id);
          return change
            ? { ...plan, name: change.name.trim(), price: change.price, billing: draft.billing }
            : { ...plan, billing: draft.billing };
        }),
        updatedAt: this.mockBackendService.now(),
      };
      this.products.update((products) => products.map((item) => (item.id === id ? product : item)));
      return product;
    });
  }

  private findProduct(id: string): Product {
    const product = this.products().find((item) => item.id === id);
    if (!product) {
      throw notFoundError();
    }
    return product;
  }
}
