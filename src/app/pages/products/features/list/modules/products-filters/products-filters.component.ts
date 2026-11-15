import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import {
  TxFilterField,
  TxFiltersPanel,
  TxFiltersReset,
  TxHasFilterValuePipe,
} from '@tectra-ng/blocks/filters-panel';
import { TxButton } from '@tectra-ng/ui/button';
import { TxInput } from '@tectra-ng/ui/input';
import { TxLabel } from '@tectra-ng/ui/label';
import { TxMultiselect } from '@tectra-ng/ui/multiselect';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDebounceInput } from '@tectra-ng/utils/debounce-input';
import { ProductsListService } from '../../services/products-list.service';

@Component({
  selector: 'moss-products-filters',
  imports: [
    FormsModule,
    TranslocoDirective,
    TxFiltersPanel,
    TxFilterField,
    TxFiltersReset,
    TxHasFilterValuePipe,
    TxButton,
    TxInput,
    TxLabel,
    TxMultiselect,
    TxTooltip,
    TxDebounceInput,
  ],
  templateUrl: './products-filters.component.html',
  styleUrl: './products-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductsFiltersComponent {
  private productsListService = inject(ProductsListService);

  protected readonly filters = this.productsListService.filters;
  protected readonly groups = this.productsListService.groups;
  protected readonly tagOptions = this.productsListService.tagOptions;

  changeSearch(search: string): void {
    this.productsListService.updateFilters({ search: search.trim() });
  }

  changeTags(tags: string[] | null): void {
    this.productsListService.updateFilters({ tags: tags ?? [] });
  }

  resetFilters(): void {
    this.productsListService.resetFilters();
  }
}
