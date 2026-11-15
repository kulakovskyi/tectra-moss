import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxHighlightText } from '@tectra-ng/ui/highlight-text';
import { TxPill } from '@tectra-ng/ui/pill';
import {
  TxSortOrder,
  TxTable,
  TxTableCell,
  TxTableColumn,
  TxTableEmpty,
  TxTableLazyLoadEvent,
} from '@tectra-ng/ui/table';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { Deal } from '@moss-api/deals';
import { DEAL_STAGE_TONES } from '@moss-pages/deals/shared/deals-state';
import { DEALS_COLUMNS, DEALS_PAGE_SIZES } from '../../data/deals-board.data';
import { DEALS_BOARD_SCOPE } from '../../data/deals-board-scope.data';

@Component({
  selector: 'moss-deals-table',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxAmount,
    TxAvatar,
    TxButton,
    TxHighlightText,
    TxPill,
    TxTable,
    TxTableCell,
    TxTableEmpty,
    TxDatePipe,
  ],
  templateUrl: './deals-table.component.html',
  styleUrl: './deals-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DealsTableComponent {
  private columnHeaders = translateObjectSignal('columns', {}, DEALS_BOARD_SCOPE);

  readonly deals = input.required<Deal[]>();
  readonly total = input(0);
  readonly first = input(0);
  readonly rows = input(10);
  readonly sortField = input<string | null>(null);
  readonly sortOrder = input<TxSortOrder>(null);
  readonly search = input('');
  readonly loading = input(false);
  readonly hasFilters = input(false);

  readonly pageChanged = output<TxTableLazyLoadEvent>();
  readonly filtersReset = output();

  protected readonly pageSizes = DEALS_PAGE_SIZES;
  protected readonly stageTones = DEAL_STAGE_TONES;
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return DEALS_COLUMNS.map((column) => ({ ...column, header: headers?.[column.field] ?? '' }));
  });
}
