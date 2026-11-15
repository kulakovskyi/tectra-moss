import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxTable, TxTableCell, TxTableColumn } from '@tectra-ng/ui/table';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { ContactDeal } from '@moss-api/contacts';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { CONTACT_DEAL_COLUMNS, CONTACT_DEAL_STAGE_TONES } from '../../data/contact-detail.data';
import { CONTACT_DETAIL_SCOPE } from '../../data/contact-detail-scope.data';

@Component({
  selector: 'moss-contact-deals',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxAmount,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxPill,
    TxTable,
    TxTableCell,
    ErrorMessagePipe,
    TxDatePipe,
  ],
  templateUrl: './contact-deals.component.html',
  styleUrl: './contact-deals.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactDealsComponent {
  private columnHeaders = translateObjectSignal('deals.columns', {}, CONTACT_DETAIL_SCOPE);

  readonly deals = input<ContactDeal[]>();
  readonly error = input<unknown>();
  readonly loading = input(false);

  readonly retried = output();

  protected readonly stageTones = CONTACT_DEAL_STAGE_TONES;

  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return CONTACT_DEAL_COLUMNS.map((column) => ({
      ...column,
      header: headers?.[column.field] ?? '',
    }));
  });
  protected readonly total = computed(() =>
    (this.deals() ?? []).reduce((sum, deal) => sum + deal.amount, 0),
  );
}
