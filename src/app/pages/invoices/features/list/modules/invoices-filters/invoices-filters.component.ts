import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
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
import { InvoiceKind } from '@moss-api/invoices';
import { INVOICE_KINDS } from '@moss-pages/invoices/shared/invoices-state';
import { INVOICES_LIST_SCOPE } from '../../data/invoices-list-scope.data';
import { InvoicesListService } from '../../services/invoices-list.service';
import { InvoicesFilterOption } from '../../types/invoices-filter-option.interface';

@Component({
  selector: 'moss-invoices-filters',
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
  templateUrl: './invoices-filters.component.html',
  styleUrl: './invoices-filters.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoicesFiltersComponent {
  private invoicesListService = inject(InvoicesListService);
  private kindTexts = translateObjectSignal('kinds', {}, INVOICES_LIST_SCOPE);

  protected readonly filters = this.invoicesListService.filters;
  protected readonly invoices = this.invoicesListService.invoices;
  protected readonly kindOptions = computed<InvoicesFilterOption<InvoiceKind>[]>(() => {
    const texts = this.kindTexts();
    return INVOICE_KINDS.map((kind) => ({ label: texts?.[kind] ?? '', value: kind }));
  });

  changeSearch(search: string): void {
    this.invoicesListService.updateFilters({ search: search.trim() });
  }

  changeKind(kind: InvoiceKind | null): void {
    this.invoicesListService.updateFilters({ kind });
  }

  resetFilters(): void {
    this.invoicesListService.resetFilters();
  }
}
