import { FormArray, FormControl, FormGroup } from '@angular/forms';
import { ProductBilling, ProductStatus } from '@moss-api/products';

export interface ProductPlanControls {
  id: FormControl<string>;
  name: FormControl<string>;
  price: FormControl<number>;
}

export interface ProductFormControls {
  name: FormControl<string>;
  sku: FormControl<string>;
  description: FormControl<string>;
  price: FormControl<number>;
  billing: FormControl<ProductBilling>;
  status: FormControl<ProductStatus>;
  tags: FormControl<string[]>;
  plans: FormArray<FormGroup<ProductPlanControls>>;
}

export interface ProductFormOption<T> {
  label: string;
  value: T;
}
