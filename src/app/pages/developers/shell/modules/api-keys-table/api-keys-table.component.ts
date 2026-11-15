import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxButton } from '@tectra-ng/ui/button';
import {
  TxTable,
  TxTableAction,
  TxTableActions,
  TxTableActionsTemplate,
  TxTableCell,
  TxTableColumn,
} from '@tectra-ng/ui/table';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TxRelativeTimePipe } from '@tectra-ng/utils/relative-time';
import { ApiKey } from '@moss-api/api-keys';
import { API_KEYS_COLUMNS } from '../../data/developers.data';
import { DEVELOPERS_SCOPE } from '../../data/developers-scope.data';
import { ApiKeyExpiryComponent } from '../api-key-expiry/api-key-expiry.component';

@Component({
  selector: 'moss-api-keys-table',
  imports: [
    TranslocoDirective,
    TxButton,
    TxTable,
    TxTableAction,
    TxTableActions,
    TxTableActionsTemplate,
    TxTableCell,
    TxTag,
    TxTooltip,
    TxDatePipe,
    TxRelativeTimePipe,
    ApiKeyExpiryComponent,
  ],
  templateUrl: './api-keys-table.component.html',
  styleUrl: './api-keys-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApiKeysTableComponent {
  private columnHeaders = translateObjectSignal('keys.columns', {}, DEVELOPERS_SCOPE);

  readonly keys = input.required<ApiKey[]>();
  readonly loading = input(false);
  readonly revokingId = input<string | null>(null);
  readonly revoked = output<ApiKey>();

  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return API_KEYS_COLUMNS.map((column) => ({ ...column, header: headers?.[column.field] ?? '' }));
  });
}
