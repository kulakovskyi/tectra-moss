import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxTable, TxTableCell, TxTableColumn } from '@tectra-ng/ui/table';
import { Contact } from '@moss-api/contacts';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { COMPANY_CONTACT_COLUMNS } from '../../data/company-detail.data';
import { COMPANY_DETAIL_SCOPE } from '../../data/company-detail-scope.data';

@Component({
  selector: 'moss-company-contacts',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxAvatar,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxTable,
    TxTableCell,
    ErrorMessagePipe,
  ],
  templateUrl: './company-contacts.component.html',
  styleUrl: './company-contacts.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CompanyContactsComponent {
  private columnHeaders = translateObjectSignal('contacts.columns', {}, COMPANY_DETAIL_SCOPE);

  readonly contacts = input<Contact[]>();
  readonly error = input<unknown>();
  readonly loading = input(false);

  readonly retried = output();

  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return COMPANY_CONTACT_COLUMNS.map((column) => ({
      ...column,
      header: headers?.[column.field] ?? '',
    }));
  });
}
