import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxTable, TxTableCell, TxTableColumn } from '@tectra-ng/ui/table';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { Deal } from '@moss-api/deals';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { COMPANY_DEAL_COLUMNS, COMPANY_DEAL_STAGE_TONES } from '../../data/company-detail.data';
import { COMPANY_DETAIL_SCOPE } from '../../data/company-detail-scope.data';

@Component({
  selector: 'moss-company-deals',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxAmount,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxPill,
    TxTable,
    TxTableCell,
    TxDatePipe,
    ErrorMessagePipe,
  ],
  templateUrl: './company-deals.component.html',
  styleUrl: './company-deals.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyDealsComponent {
  private columnHeaders = translateObjectSignal('deals.columns', {}, COMPANY_DETAIL_SCOPE);

  readonly deals = input<Deal[]>();
  readonly error = input<unknown>();
  readonly loading = input(false);

  readonly retried = output();

  protected readonly stageTones = COMPANY_DEAL_STAGE_TONES;
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return COMPANY_DEAL_COLUMNS.map((column) => ({
      ...column,
      header: headers?.[column.field] ?? '',
    }));
  });
}
