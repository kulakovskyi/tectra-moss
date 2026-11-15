import { FormControl, FormGroup, Validators } from '@angular/forms';
import { QUOTE_MAX_PRICE, QUOTE_MAX_QUANTITY } from '../data/quote-wizard.data';
import { QuoteLineControls } from '../types/quote-form.interface';

export function createLineGroup(): FormGroup<QuoteLineControls> {
  return new FormGroup<QuoteLineControls>({
    itemId: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    productId: new FormControl<string | null>(null),
    description: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    quantity: new FormControl(1, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(1), Validators.max(QUOTE_MAX_QUANTITY)],
    }),
    unitPrice: new FormControl(0, {
      nonNullable: true,
      validators: [Validators.required, Validators.min(0), Validators.max(QUOTE_MAX_PRICE)],
    }),
  });
}
