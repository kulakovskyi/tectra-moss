import { FormArray, FormControl, FormGroup } from '@angular/forms';

export interface QuoteLineControls {
  itemId: FormControl<string>;
  productId: FormControl<string | null>;
  description: FormControl<string>;
  quantity: FormControl<number>;
  unitPrice: FormControl<number>;
}

export interface QuoteCustomerControls {
  customerId: FormControl<string>;
}

export interface QuoteItemsControls {
  lines: FormArray<FormGroup<QuoteLineControls>>;
}

export interface QuoteTermsControls {
  issueDate: FormControl<Date>;
  paymentTerms: FormControl<number>;
  taxRate: FormControl<number>;
  notes: FormControl<string>;
}

export interface QuoteFormControls {
  customer: FormGroup<QuoteCustomerControls>;
  items: FormGroup<QuoteItemsControls>;
  terms: FormGroup<QuoteTermsControls>;
}
