import { Injectable, ResourceRef, Signal, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { Product, ProductDraft, ProductsApiService } from '@moss-api/products';
import { isApiError } from '@moss-api/shared/http';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { PRODUCT_DETAIL_SCOPE } from '../data/product-detail-scope.data';

@Injectable()
export class ProductDetailService {
  private productsApiService = inject(ProductsApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private savedToast = translateSignal('toasts.saved', {}, PRODUCT_DETAIL_SCOPE);

  readonly isSaving = signal(false);
  readonly fieldErrors = signal<Record<string, string>>({});

  productResource(id: Signal<string>): ResourceRef<Product | undefined> {
    return rxResource({
      params: () => id(),
      stream: ({ params }) => this.productsApiService.getProduct(params),
    });
  }

  relatedProductsResource(id: Signal<string>): ResourceRef<Product[] | undefined> {
    return rxResource({
      params: () => id(),
      stream: ({ params }) => this.productsApiService.listRelatedProducts(params),
    });
  }

  saveProduct(id: string, draft: ProductDraft): Observable<Product> {
    this.isSaving.set(true);
    this.fieldErrors.set({});
    return this.productsApiService.updateProduct(id, draft).pipe(
      tap(() => this.txToastService.success(this.savedToast())),
      catchError((error: unknown) => {
        const fieldErrors = isApiError(error) ? error.fieldErrors : {};
        this.fieldErrors.set(fieldErrors);
        if (!Object.keys(fieldErrors).length) {
          this.apiErrorsService.toast(error);
        }
        return EMPTY;
      }),
      finalize(() => this.isSaving.set(false)),
    );
  }

  clearFieldErrors(): void {
    this.fieldErrors.set({});
  }
}
