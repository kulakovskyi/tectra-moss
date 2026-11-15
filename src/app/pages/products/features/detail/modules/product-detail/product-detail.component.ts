import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  input,
  untracked,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormArray, FormControl, FormGroup, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxPill } from '@tectra-ng/ui/pill';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { trackFormChanges } from '@tectra-ng/utils/form-changes';
import { TxGoBack } from '@tectra-ng/utils/go-back';
import { TxTitle } from '@tectra-ng/utils/title';
import { Product, ProductBilling, ProductStatus } from '@moss-api/products';
import {
  PRODUCT_BILLINGS,
  PRODUCT_STATUSES,
  PRODUCT_STATUS_TONES,
} from '@moss-pages/products/shared/products-state';
import { ErrorMessagePipe, asApiError } from '@moss-pages/shared/errors';
import { UnsavedChanges } from '@moss-pages/shared/guards';
import {
  PRODUCT_DESCRIPTION_MAX_LENGTH,
  PRODUCT_MAX_PRICE,
  PRODUCT_MIN_PRICE,
  PRODUCT_NAME_MAX_LENGTH,
  PRODUCT_SKU_PATTERN,
} from '../../data/product-detail.data';
import { PRODUCT_DETAIL_SCOPE } from '../../data/product-detail-scope.data';
import { createPlanGroup } from '../../functions/create-plan-group';
import { toProductDraft } from '../../functions/to-product-draft';
import { provideProductDetailScope } from '../../providers/transloco.provider';
import { ProductDetailService } from '../../services/product-detail.service';
import {
  ProductFormControls,
  ProductFormOption,
  ProductPlanControls,
} from '../../types/product-form.interface';
import { ProductDetailSkeletonComponent } from '../product-detail-skeleton/product-detail-skeleton.component';
import { ProductGalleryComponent } from '../product-gallery/product-gallery.component';
import { ProductPriceFormComponent } from '../product-price-form/product-price-form.component';
import { ProductRelatedComponent } from '../product-related/product-related.component';

@Component({
  selector: 'moss-product-detail',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxPill,
    TxSkeleton,
    TxGoBack,
    ErrorMessagePipe,
    ProductDetailSkeletonComponent,
    ProductGalleryComponent,
    ProductPriceFormComponent,
    ProductRelatedComponent,
  ],
  providers: [provideProductDetailScope(), ProductDetailService],
  templateUrl: './product-detail.component.html',
  styleUrl: './product-detail.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductDetailComponent implements UnsavedChanges {
  private productDetailService = inject(ProductDetailService);
  private txTitle = inject(TxTitle);
  private destroyRef = inject(DestroyRef);
  private billingTexts = translateObjectSignal('billing', {}, PRODUCT_DETAIL_SCOPE);
  private statusTexts = translateObjectSignal('status', {}, PRODUCT_DETAIL_SCOPE);

  readonly id = input.required<string>();

  readonly form = new FormGroup<ProductFormControls>({
    name: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.maxLength(PRODUCT_NAME_MAX_LENGTH)],
    }),
    sku: new FormControl('', {
      nonNullable: true,
      validators: [Validators.required, Validators.pattern(PRODUCT_SKU_PATTERN)],
    }),
    description: new FormControl('', {
      nonNullable: true,
      validators: [Validators.maxLength(PRODUCT_DESCRIPTION_MAX_LENGTH)],
    }),
    price: new FormControl(0, {
      nonNullable: true,
      validators: [
        Validators.required,
        Validators.min(PRODUCT_MIN_PRICE),
        Validators.max(PRODUCT_MAX_PRICE),
      ],
    }),
    billing: new FormControl(ProductBilling.Monthly, { nonNullable: true }),
    status: new FormControl(ProductStatus.Active, { nonNullable: true }),
    tags: new FormControl<string[]>([], { nonNullable: true }),
    plans: new FormArray<FormGroup<ProductPlanControls>>([]),
  });

  readonly changes = trackFormChanges(this.form);

  protected readonly product = this.productDetailService.productResource(this.id);
  protected readonly related = this.productDetailService.relatedProductsResource(this.id);
  protected readonly isSaving = this.productDetailService.isSaving;
  protected readonly fieldErrors = this.productDetailService.fieldErrors;
  protected readonly statusTones = PRODUCT_STATUS_TONES;
  protected readonly isNotFound = computed(() => asApiError(this.product.error())?.status === 404);
  protected readonly relatedProducts = computed(() =>
    this.related.hasValue() ? this.related.value() : [],
  );
  protected readonly billingOptions = computed<ProductFormOption<ProductBilling>[]>(() => {
    const texts = this.billingTexts();
    return PRODUCT_BILLINGS.map((billing) => ({ label: texts?.[billing] ?? '', value: billing }));
  });
  protected readonly statusOptions = computed<ProductFormOption<ProductStatus>[]>(() => {
    const texts = this.statusTexts();
    return PRODUCT_STATUSES.map((status) => ({ label: texts?.[status] ?? '', value: status }));
  });

  constructor() {
    this.productDetailService.clearFieldErrors();
    effect(() => {
      const product = this.product.hasValue() ? this.product.value() : undefined;
      if (product) {
        untracked(() => this.fillForm(product));
      }
    });
    effect(() => {
      this.txTitle.setPage(this.product.hasValue() ? this.product.value()?.name : undefined, {
        translate: false,
      });
    });
  }

  hasUnsavedChanges(): boolean {
    return this.changes.changed() && !this.isSaving();
  }

  saveProduct(): void {
    this.productDetailService
      .saveProduct(this.id(), this.form.getRawValue())
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((product) => this.product.set(product));
  }

  revertProduct(): void {
    this.productDetailService.clearFieldErrors();
    this.changes.revert();
  }

  reloadProduct(): void {
    this.product.reload();
  }

  private fillForm(product: Product): void {
    const draft = toProductDraft(product);
    this.form.controls.plans.clear();
    draft.plans.forEach((plan) => this.form.controls.plans.push(createPlanGroup(plan)));
    this.form.reset(draft);
    this.changes.commit();
  }
}
