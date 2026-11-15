import { Injectable, inject, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { map } from 'rxjs';
import { ProductsApiService, ProductsQuery } from '@moss-api/products';
import { PRODUCTS_INITIAL_FILTERS } from '../data/products-list.data';
import { toPriceListNodes } from '../functions/to-price-list-nodes';
import { PriceList } from '../types/price-list.interface';
import { ProductsFilterOption } from '../types/products-filter-option.interface';

@Injectable()
export class ProductsListService {
  private productsApiService = inject(ProductsApiService);

  readonly filters = txFilterState({
    key: 'moss.products.filters',
    initial: PRODUCTS_INITIAL_FILTERS,
    url: true,
  });

  readonly groups = rxResource({
    params: () => this.filters.value(),
    stream: ({ params }) =>
      this.productsApiService.listProductGroups(params).pipe(
        map((page): PriceList => ({
          nodes: toPriceListNodes(page.items),
          productCount: page.items.reduce((sum, group) => sum + group.products.length, 0),
        })),
      ),
  });

  readonly tagOptions = rxResource({
    stream: () =>
      this.productsApiService
        .listProductTags()
        .pipe(
          map((tags): ProductsFilterOption[] => tags.map((tag) => ({ label: tag, value: tag }))),
        ),
  });

  readonly priceList = linkedSignal<PriceList | undefined, PriceList | undefined>({
    source: () => (this.groups.hasValue() ? this.groups.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  updateFilters(patch: Partial<Pick<ProductsQuery, 'search' | 'tags'>>): void {
    this.filters.patch({ ...patch, page: 1 });
  }

  resetFilters(): void {
    this.filters.reset();
  }

  reloadProducts(): void {
    this.groups.reload();
    if (this.tagOptions.error()) {
      this.tagOptions.reload();
    }
  }
}
