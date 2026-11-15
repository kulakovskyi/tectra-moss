import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxWizardStepHead } from '@tectra-ng/blocks/wizard';
import { TxDatePicker } from '@tectra-ng/ui/datepicker';
import { TxField } from '@tectra-ng/ui/field';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTextarea } from '@tectra-ng/ui/textarea';
import { QUOTE_NOTES_MAX_LENGTH } from '../../data/quote-wizard.data';
import { QuoteTermsControls } from '../../types/quote-form.interface';
import { QuoteOption } from '../../types/quote-option.interface';

@Component({
  selector: 'moss-quote-terms-step',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxWizardStepHead,
    TxDatePicker,
    TxField,
    TxSelect,
    TxTextarea,
  ],
  templateUrl: './quote-terms-step.component.html',
  styleUrl: './quote-terms-step.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QuoteTermsStepComponent {
  readonly group = input.required<FormGroup<QuoteTermsControls>>();
  readonly termOptions = input.required<QuoteOption<number>[]>();
  readonly taxOptions = input.required<QuoteOption<number>[]>();

  protected readonly notesMaxLength = QUOTE_NOTES_MAX_LENGTH;
}
