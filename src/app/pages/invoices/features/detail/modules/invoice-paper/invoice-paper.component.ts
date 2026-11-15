import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxQrCode } from '@tectra-ng/blocks/qr-code';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCountry } from '@tectra-ng/ui/country';
import { TxMessage } from '@tectra-ng/ui/message';
import { TxTable, TxTableCell, TxTableColumn } from '@tectra-ng/ui/table';
import { TxTag } from '@tectra-ng/ui/tag';
import { TxCopy } from '@tectra-ng/utils/clipboard';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { Invoice, InvoiceKind } from '@moss-api/invoices';
import { InvoiceTotals } from '@moss-pages/invoices/shared/invoices-state';
import { INVOICE_LINE_COLUMNS, INVOICE_QR_SIZE } from '../../data/invoice-detail.data';
import { INVOICE_DETAIL_SCOPE } from '../../data/invoice-detail-scope.data';
import { InvoiceLineRow } from '../../types/invoice-line-row.interface';

@Component({
  selector: 'moss-invoice-paper',
  imports: [
    TranslocoDirective,
    TxQrCode,
    TxAmount,
    TxButton,
    TxCountry,
    TxMessage,
    TxTable,
    TxTableCell,
    TxTag,
    TxCopy,
    TxDatePipe,
  ],
  templateUrl: './invoice-paper.component.html',
  styleUrl: './invoice-paper.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InvoicePaperComponent {
  private columnHeaders = translateObjectSignal('paper.columns', {}, INVOICE_DETAIL_SCOPE);

  readonly invoice = input.required<Invoice>();
  readonly rows = input.required<InvoiceLineRow[]>();
  readonly totals = input.required<InvoiceTotals>();
  readonly taxLabel = input.required<string>();
  readonly paidAt = input<string | null>(null);

  protected readonly kinds = InvoiceKind;
  protected readonly qrSize = INVOICE_QR_SIZE;
  protected readonly rowTypes: readonly InvoiceLineRow[] = [];
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return INVOICE_LINE_COLUMNS.map((column) => ({
      ...column,
      header: headers?.[column.field] ?? '',
    }));
  });
}
