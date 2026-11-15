import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxWizardStepHead } from '@tectra-ng/blocks/wizard';
import { TxAmount } from '@tectra-ng/ui/amount';
import { TxButton } from '@tectra-ng/ui/button';
import { TxField } from '@tectra-ng/ui/field';
import { TxInputNumber } from '@tectra-ng/ui/input-number';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTooltip } from '@tectra-ng/ui/tooltip';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { QUOTE_MAX_PRICE, QUOTE_MAX_QUANTITY } from '../../data/quote-wizard.data';
import { QuoteItemsControls } from '../../types/quote-form.interface';
import { QuoteItemGroup } from '../../types/quote-item-group.interface';

@Component({
  selector: 'moss-quote-items-step',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxWizardStepHead,
    TxAmount,
    TxButton,
    TxField,
    TxInputNumber,
    TxMessage,
    TxMessageActions,
    TxSelect,
    TxSkeleton,
    TxTooltip,
    ErrorMessagePipe,
  ],
  templateUrl: './quote-items-step.component.html',
  styleUrl: './quote-items-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuoteItemsStepComponent {
  readonly group = input.required<FormGroup<QuoteItemsControls>>();
  readonly itemGroups = input.required<QuoteItemGroup[]>();
  readonly lineTotals = input.required<number[]>();
  readonly subtotal = input.required<number>();
  readonly currency = input.required<string>();
  readonly loading = input(false);
  readonly error = input<unknown>();
  readonly added = output();
  readonly removed = output<number>();
  readonly retried = output();

  protected readonly maxQuantity = QUOTE_MAX_QUANTITY;
  protected readonly maxPrice = QUOTE_MAX_PRICE;
}
