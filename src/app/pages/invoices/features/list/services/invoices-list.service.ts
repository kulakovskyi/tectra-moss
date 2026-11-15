import { Injectable, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { pageToFirst } from '@tectra-ng/ui/paginator';
import { TxTableLazyLoadEvent } from '@tectra-ng/ui/table';
import { TxToastService } from '@tectra-ng/ui/toast';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { EMPTY, Observable, catchError, finalize, tap } from 'rxjs';
import { Invoice, InvoicesApiService } from '@moss-api/invoices';
import { ListPage, toListQuery } from '@moss-api/shared/http';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import { INVOICES_INITIAL_FILTERS } from '../data/invoices-list.data';
import { INVOICES_LIST_SCOPE } from '../data/invoices-list-scope.data';
import { InvoicesFiltersPatch } from '../types/invoices-filters-patch.type';

@Injectable()
export class InvoicesListService {
  private invoicesApiService = inject(InvoicesApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private duplicatedToast = translateSignal('toasts.duplicated', {}, INVOICES_LIST_SCOPE);

  readonly filters = txFilterState({
    key: 'moss.invoices.filters',
    initial: INVOICES_INITIAL_FILTERS,
    url: true,
  });

  readonly invoices = rxResource({
    params: () => this.filters.value(),
    stream: ({ params }) => this.invoicesApiService.listInvoices(params),
  });

  readonly summary = rxResource({
    stream: () => this.invoicesApiService.getInvoicesSummary(),
  });

  readonly invoicesPage = linkedSignal<
    ListPage<Invoice> | undefined,
    ListPage<Invoice> | undefined
  >({
    source: () => (this.invoices.hasValue() ? this.invoices.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly first = computed(() =>
    pageToFirst(this.filters.value().page - 1, this.filters.value().limit),
  );
  readonly total = computed(() => this.invoicesPage()?.total ?? 0);
  readonly duplicatingId = signal<string | null>(null);

  updateFilters(patch: InvoicesFiltersPatch): void {
    this.filters.patch({ ...patch, page: 1 });
  }

  changePage(event: TxTableLazyLoadEvent): void {
    this.filters.patch(toListQuery(event));
  }

  resetFilters(): void {
    this.filters.reset();
  }

  reloadInvoices(): void {
    this.invoices.reload();
    this.summary.reload();
  }

  duplicateInvoice(id: string): Observable<Invoice> {
    this.duplicatingId.set(id);
    return this.invoicesApiService.duplicateInvoice(id).pipe(
      tap(() => {
        this.txToastService.success(this.duplicatedToast());
        this.reloadInvoices();
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.duplicatingId.set(null)),
    );
  }
}
