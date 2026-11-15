import { Injectable, ResourceRef, Signal, inject, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { TxToastService } from '@tectra-ng/ui/toast';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { Invoice, InvoicesApiService } from '@moss-api/invoices';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { INVOICE_DETAIL_SCOPE } from '../data/invoice-detail-scope.data';

@Injectable()
export class InvoiceDetailService {
  private invoicesApiService = inject(InvoicesApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private sentToast = translateSignal('toasts.sent', {}, INVOICE_DETAIL_SCOPE);
  private paidToast = translateSignal('toasts.paid', {}, INVOICE_DETAIL_SCOPE);
  private duplicatedToast = translateSignal('toasts.duplicated', {}, INVOICE_DETAIL_SCOPE);

  readonly isUpdating = signal(false);
  readonly isDuplicating = signal(false);

  invoiceResource(id: Signal<string>): ResourceRef<Invoice | undefined> {
    return rxResource({
      params: () => id(),
      stream: ({ params }) => this.invoicesApiService.getInvoice(params),
    });
  }

  markInvoiceSent(id: string): Observable<Invoice> {
    return this.updateInvoice(this.invoicesApiService.markInvoiceSent(id), this.sentToast);
  }

  markInvoicePaid(id: string): Observable<Invoice> {
    return this.updateInvoice(this.invoicesApiService.markInvoicePaid(id), this.paidToast);
  }

  duplicateInvoice(id: string): Observable<Invoice> {
    this.isDuplicating.set(true);
    return this.invoicesApiService.duplicateInvoice(id).pipe(
      tap(() => this.txToastService.success(this.duplicatedToast())),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isDuplicating.set(false)),
    );
  }

  private updateInvoice(request: Observable<Invoice>, toast: Signal<string>): Observable<Invoice> {
    this.isUpdating.set(true);
    return request.pipe(
      tap(() => this.txToastService.success(toast())),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isUpdating.set(false)),
    );
  }
}
