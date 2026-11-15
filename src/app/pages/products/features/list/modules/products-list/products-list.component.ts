import { ChangeDetectionStrategy, Component, computed, inject, linkedSignal } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxHighlightText } from '@tectra-ng/ui/highlight-text';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxTableCell, TxTableColumn, TxTableEmpty } from '@tectra-ng/ui/table';
import { TxTagList } from '@tectra-ng/ui/tag';
import { TxTreeTable } from '@tectra-ng/ui/tree-table';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { PRODUCT_STATUS_TONES } from '@moss-pages/products/shared/products-state';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { PRODUCTS_COLUMNS } from '../../data/products-list.data';
import { PRODUCTS_LIST_SCOPE } from '../../data/products-list-scope.data';
import { branchKeys } from '../../functions/branch-keys';
import { provideProductsListScope } from '../../providers/transloco.provider';
import { ProductsListService } from '../../services/products-list.service';
import { PriceListRow } from '../../types/price-list-row.interface';
import { PriceListRowKind } from '../../types/price-list-row-kind.enum';
import { PriceListNameComponent } from '../price-list-name/price-list-name.component';
import { ProductsFiltersComponent } from '../products-filters/products-filters.component';
import { ProductsSkeletonComponent } from '../products-skeleton/products-skeleton.component';

@Component({
  selector: 'moss-products-list',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxAmount,
    TxButton,
    TxHighlightText,
    TxMessage,
    TxMessageActions,
    TxPill,
    TxTableCell,
    TxTableEmpty,
    TxTagList,
    TxTreeTable,
    TxPluralFormPipe,
    TxRelativeTimePipe,
    ErrorMessagePipe,
    PriceListNameComponent,
    ProductsFiltersComponent,
    ProductsSkeletonComponent,
  ],
  providers: [provideProductsListScope(), ProductsListService],
  templateUrl: './products-list.component.html',
  styleUrl: './products-list.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsListComponent {
  private productsListService = inject(ProductsListService);
  private columnHeaders = translateObjectSignal('columns', {}, PRODUCTS_LIST_SCOPE);

  protected readonly kinds = PriceListRowKind;
  protected readonly rowTypes: readonly PriceListRow[] = [];
  protected readonly statusTones = PRODUCT_STATUS_TONES;
  protected readonly filters = this.productsListService.filters;
  protected readonly groups = this.productsListService.groups;
  protected readonly priceList = this.productsListService.priceList;
  protected readonly nodes = computed(() => this.priceList()?.nodes ?? []);
  protected readonly productCount = computed(() => this.priceList()?.productCount ?? 0);
  protected readonly expandedKeys = linkedSignal<unknown[]>(() =>
    this.filters.isInitial() ? this.nodes().map((node) => node.key) : branchKeys(this.nodes()),
  );
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return PRODUCTS_COLUMNS.map((column) => ({ ...column, header: headers?.[column.field] ?? '' }));
  });

  expandAll(): void {
    this.expandedKeys.set(branchKeys(this.nodes()));
  }

  collapseAll(): void {
    this.expandedKeys.set([]);
  }

  reloadProducts(): void {
    this.productsListService.reloadProducts();
  }

  resetFilters(): void {
    this.productsListService.resetFilters();
  }
}
