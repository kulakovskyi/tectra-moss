import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCard } from '@tectra-ng/ui/card';
import { TxExport, TxExportFetch, TxExportField } from '@tectra-ng/ui/export';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import {
  TxTable,
  TxTableCell,
  TxTableColumn,
  TxTableEmpty,
  TxTableLazyLoadEvent,
} from '@tectra-ng/ui/table';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { TxPluralFormPipe } from '@tectra-ng/utils/plural';
import { BillingInvoice, BillingInvoicesQuery } from '@moss-api/settings';
import { ListPage } from '@moss-api/shared/http';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import {
  BILLING_EXPORT_FORMATS,
  BILLING_EXPORT_OPTIONS,
  BILLING_INVOICE_COLUMNS,
} from '../../data/settings-billing.data';
import { SETTINGS_BILLING_SCOPE } from '../../data/settings-billing-scope.data';
import { BillingInvoiceColumn } from '../../types/billing-invoice-column.enum';
import { BillingInvoiceStatusComponent } from '../billing-invoice-status/billing-invoice-status.component';

@Component({
  selector: 'moss-billing-invoices',
  imports: [
    TranslocoDirective,
    TxEmptyState,
    TxAmount,
    TxButton,
    TxCard,
    TxExport,
    TxMessage,
    TxMessageActions,
    BillingInvoiceStatusComponent,
    TxTable,
    TxTableCell,
    TxTableEmpty,
    TxDatePipe,
    TxPluralFormPipe,
    ErrorMessagePipe,
  ],
  templateUrl: './billing-invoices.component.html',
  styleUrl: './billing-invoices.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BillingInvoicesComponent {
  readonly page = input.required<ListPage<BillingInvoice> | undefined>();
  readonly error = input.required<unknown>();
  readonly loading = input.required<boolean>();
  readonly first = input.required<number>();
  readonly query = input.required<BillingInvoicesQuery>();
  readonly fetchAll = input.required<TxExportFetch<BillingInvoice>>();
  readonly lazyLoad = output<TxTableLazyLoadEvent>();
  readonly retry = output();

  private columnTexts = translateObjectSignal('invoices.columns', {}, SETTINGS_BILLING_SCOPE);
  private statusTexts = translateObjectSignal('invoices.statuses', {}, SETTINGS_BILLING_SCOPE);
  private planTexts = translateObjectSignal('plans', {}, SETTINGS_BILLING_SCOPE);

  protected readonly exportFormats = BILLING_EXPORT_FORMATS;
  protected readonly exportOptions = BILLING_EXPORT_OPTIONS;
  protected readonly total = computed(() => this.page()?.total ?? 0);

  protected readonly columns = computed<TxTableColumn[]>(() => {
    const texts = this.columnTexts();
    return BILLING_INVOICE_COLUMNS.map((column) => ({
      ...column,
      header: texts?.[column.field] ?? '',
    }));
  });

  protected readonly exportFields = computed<TxExportField<BillingInvoice>[]>(() => {
    const titles = this.columnTexts();
    const statuses = this.statusTexts();
    const plans = this.planTexts();
    return [
      { field: BillingInvoiceColumn.Number, title: titles?.[BillingInvoiceColumn.Number] },
      {
        field: BillingInvoiceColumn.IssuedAt,
        title: titles?.[BillingInvoiceColumn.IssuedAt],
        type: 'date',
      },
      {
        field: BillingInvoiceColumn.Plan,
        title: titles?.[BillingInvoiceColumn.Plan],
        aggregator: (_value, row) => plans?.[row.plan]?.name ?? row.plan,
      },
      {
        field: BillingInvoiceColumn.Amount,
        title: titles?.[BillingInvoiceColumn.Amount],
        type: 'number',
        format: '#,##0.00',
      },
      {
        field: BillingInvoiceColumn.Status,
        title: titles?.[BillingInvoiceColumn.Status],
        aggregator: (_value, row) => statuses?.[row.status] ?? row.status,
      },
    ];
  });
}
