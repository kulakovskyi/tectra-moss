import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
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
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDebounceInput } from '@tectra-ng/utils/debounce-input';
import { DealsBoardService } from '../../services/deals-board.service';
import { DealsOption } from '../../types/deals-option.interface';

@Component({
  selector: 'moss-deals-filters',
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
    TxSelect,
    TxTooltip,
    TxDebounceInput,
  ],
  templateUrl: './deals-filters.component.html',
  styleUrl: './deals-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealsFiltersComponent {
  private dealsBoardService = inject(DealsBoardService);

  protected readonly filters = this.dealsBoardService.filters;
  protected readonly isLoading = this.dealsBoardService.isLoading;
  protected readonly hasFilters = this.dealsBoardService.hasFilters;
  protected readonly ownerOptions = computed<DealsOption[]>(() =>
    (this.dealsBoardService.owners.hasValue() ? this.dealsBoardService.owners.value() : []).map(
      (owner) => ({ label: owner.name, value: owner.id }),
    ),
  );

  changeSearch(search: string): void {
    this.dealsBoardService.changeSearch(search);
  }

  changeOwner(ownerId: string | null): void {
    this.dealsBoardService.changeOwner(ownerId);
  }

  resetFilters(): void {
    this.dealsBoardService.resetFilters();
  }
}
