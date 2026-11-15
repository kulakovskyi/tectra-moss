import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxWizardStepHead } from '@tectra-ng/blocks/wizard';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxTable, TxTableCell, TxTableColumn } from '@tectra-ng/ui/table';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { InvoiceParty } from '@moss-api/invoices';
import { InvoiceTotals } from '@moss-pages/invoices/shared/invoices-state';
import { QUOTE_REVIEW_COLUMNS } from '../../data/quote-wizard.data';
import { QUOTE_WIZARD_SCOPE } from '../../data/quote-wizard-scope.data';
import { QuoteReviewLine } from '../../types/quote-review-line.interface';

@Component({
  selector: 'moss-quote-review-step',
  imports: [TranslocoDirective, TxWizardStepHead, TxAmount, TxTable, TxTableCell, TxDatePipe],
  templateUrl: './quote-review-step.component.html',
  styleUrl: './quote-review-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuoteReviewStepComponent {
  private columnHeaders = translateObjectSignal('review.columns', {}, QUOTE_WIZARD_SCOPE);

  readonly customer = input<InvoiceParty | undefined>();
  readonly lines = input.required<QuoteReviewLine[]>();
  readonly totals = input.required<InvoiceTotals>();
  readonly currency = input.required<string>();
  readonly issueDate = input.required<Date>();
  readonly dueDate = input.required<Date>();
  readonly taxLabel = input.required<string>();
  readonly notes = input('');

  protected readonly rowTypes: readonly QuoteReviewLine[] = [];
  protected readonly columns = computed<TxTableColumn[]>(() => {
    const headers = this.columnHeaders();
    return QUOTE_REVIEW_COLUMNS.map((column) => ({
      ...column,
      header: headers?.[column.field] ?? '',
    }));
  });
}
