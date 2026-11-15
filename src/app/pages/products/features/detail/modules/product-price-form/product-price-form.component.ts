import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';
import { TranslocoDirective } from '@jsverse/transloco';
import { ProductBilling, ProductStatus } from '@moss-api/products';
import { TxButton } from '@tectra-ng/ui/button';
import { TxChipsInput } from '@tectra-ng/ui/chips-input';
import { TxField } from '@tectra-ng/ui/field';
import { TxInput } from '@tectra-ng/ui/input';
import { TxInputMask } from '@tectra-ng/ui/input-mask';
import { TxInputNumber } from '@tectra-ng/ui/input-number';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxTextarea } from '@tectra-ng/ui/textarea';
import { TxScrollToInvalid } from '@tectra-ng/utils/form-validation';
import {
  PRODUCT_MAX_PRICE,
  PRODUCT_SKU_LETTERS,
  PRODUCT_SKU_MASK,
  PRODUCT_TAGS_MAX,
} from '../../data/product-detail.data';
import { ProductFormControls, ProductFormOption } from '../../types/product-form.interface';

@Component({
  selector: 'moss-product-price-form',
  imports: [
    ReactiveFormsModule,
    TranslocoDirective,
    TxButton,
    TxChipsInput,
    TxField,
    TxInput,
    TxInputMask,
    TxInputNumber,
    TxSelect,
    TxTextarea,
    TxScrollToInvalid,
  ],
  templateUrl: './product-price-form.component.html',
  styleUrl: './product-price-form.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductPriceFormComponent {
  readonly form = input.required<FormGroup<ProductFormControls>>();
  readonly currency = input.required<string>();
  readonly billingOptions = input.required<ProductFormOption<ProductBilling>[]>();
  readonly statusOptions = input.required<ProductFormOption<ProductStatus>[]>();
  readonly fieldErrors = input<Record<string, string>>({});
  readonly isSaving = input(false);
  readonly isChanged = input(false);
  readonly saved = output();
  readonly reverted = output();

  protected readonly skuMask = PRODUCT_SKU_MASK;
  protected readonly skuLetters = PRODUCT_SKU_LETTERS;
  protected readonly maxPrice = PRODUCT_MAX_PRICE;
  protected readonly maxTags = PRODUCT_TAGS_MAX;
}
