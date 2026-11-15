import { Injectable, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, map, tap } from 'rxjs';
import { Invoice, InvoiceDraft, InvoicesApiService } from '@moss-api/invoices';
import { ProductsApiService } from '@moss-api/products';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { QUOTE_PRODUCTS_QUERY } from '../data/quote-wizard.data';
import { QUOTE_WIZARD_SCOPE } from '../data/quote-wizard-scope.data';
import { toQuoteItems } from '../functions/to-quote-items';

@Injectable()
export class QuoteWizardService {
  private invoicesApiService = inject(InvoicesApiService);
  private productsApiService = inject(ProductsApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private createdToast = translateSignal('toasts.created', {}, QUOTE_WIZARD_SCOPE);

  readonly customers = rxResource({
    stream: () => this.invoicesApiService.listInvoiceCustomers(),
  });

  readonly items = rxResource({
    stream: () =>
      this.productsApiService
        .listProductGroups(QUOTE_PRODUCTS_QUERY)
        .pipe(map((page) => toQuoteItems(page.items))),
  });

  readonly isSaving = signal(false);

  createQuote(draft: InvoiceDraft): Observable<Invoice> {
    this.isSaving.set(true);
    return this.invoicesApiService.createInvoice(draft).pipe(
      tap(() => this.txToastService.success(this.createdToast())),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isSaving.set(false)),
    );
  }
}
