import { FormControl, FormGroup, Validators } from '@angular/forms';
import { ProductPlanDraft } from '@moss-api/products';
import {
  PRODUCT_MAX_PRICE,
  PRODUCT_MIN_PRICE,
  PRODUCT_NAME_MAX_LENGTH,
} from '../data/product-detail.data';
import { ProductPlanControls } from '../types/product-form.interface';

export function createPlanGroup(plan: ProductPlanDraft): FormGroup<ProductPlanControls> {
  return new FormGroup<ProductPlanControls>({
    id: new FormControl(plan.id, { nonNullable: true }),
    name: new FormControl(plan.name, {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(PRODUCT_NAME_MAX_LENGTH)],
    }),
    price: new FormControl(plan.price, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.min(PRODUCT_MIN_PRICE),
        Validators.max(PRODUCT_MAX_PRICE),
      ],
    }),
  });
}
