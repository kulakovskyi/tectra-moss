import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxWizardStepHead } from '@tectra-ng/blocks/wizard';
import { TxAvatar } from '@tectra-ng/ui/avatar';
import { TxButton } from '@tectra-ng/ui/button';
import { TxCountry } from '@tectra-ng/ui/country';
import { TxField } from '@tectra-ng/ui/field';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { InvoiceParty } from '@moss-api/invoices';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { QuoteCustomerControls } from '../../types/quote-form.interface';

@Component({
  selector: 'moss-quote-customer-step',
  imports: [
    ReactiveFormsModule,
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxWizardStepHead,
    TxAvatar,
    TxButton,
    TxCountry,
    TxField,
    TxMessage,
    TxMessageActions,
    TxSelect,
    TxSkeleton,
    ErrorMessagePipe,
  ],
  templateUrl: './quote-customer-step.component.html',
  styleUrl: './quote-customer-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuoteCustomerStepComponent {
  readonly group = input.required<FormGroup<QuoteCustomerControls>>();
  readonly customers = input.required<InvoiceParty[]>();
  readonly customer = input<InvoiceParty | undefined>();
  readonly loading = input(false);
  readonly error = input<unknown>();
  readonly retried = output();
}
