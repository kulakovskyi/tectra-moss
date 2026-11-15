import { Injectable, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { translateSignal } from '@jsverse/transloco';
import { pageToFirst } from '@tectra-ng/ui/paginator';
import { TxTableLazyLoadEvent } from '@tectra-ng/ui/table';
import { TxToastService } from '@tectra-ng/ui/toast';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { EMPTY, Observable, catchError, finalize, firstValueFrom, map, tap } from 'rxjs';
import {
  BillingCycle,
  BillingInvoice,
  BillingOverview,
  BillingPlanChange,
  SettingsApiService,
} from '@moss-api/settings';
import { ListPage, toListQuery } from '@moss-api/shared/http';
import { ApiErrorsService } from '@moss-pages/shared/errors';
import {
  BILLING_EXPORT_LIMIT,
  BILLING_INITIAL_FILTERS,
  BILLING_INVOICES_INITIAL_QUERY,
} from '../data/settings-billing.data';
import { SETTINGS_BILLING_SCOPE } from '../data/settings-billing-scope.data';

@Injectable()
export class SettingsBillingService {
  private settingsApiService = inject(SettingsApiService);
  private apiErrorsService = inject(ApiErrorsService);
  private txToastService = inject(TxToastService);

  private planChangedToast = translateSignal('toasts.planChanged', {}, SETTINGS_BILLING_SCOPE);

  readonly filters = txFilterState({
    key: 'moss.settings-billing.filters',
    initial: BILLING_INITIAL_FILTERS,
    url: true,
  });

  readonly invoicesQuery = txFilterState({
    key: 'moss.settings-billing.invoices',
    initial: BILLING_INVOICES_INITIAL_QUERY,
    url: true,
  });

  readonly billing = rxResource({
    stream: () => this.settingsApiService.getBilling(),
  });

  readonly invoices = rxResource({
    params: () => this.invoicesQuery.value(),
    stream: ({ params }) => this.settingsApiService.listInvoices(params),
  });

  readonly invoicesPage = linkedSignal<
    ListPage<BillingInvoice> | undefined,
    ListPage<BillingInvoice> | undefined
  >({
    source: () => (this.invoices.hasValue() ? this.invoices.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly invoicesFirst = computed(() =>
    pageToFirst(this.invoicesQuery.value().page - 1, this.invoicesQuery.value().limit),
  );
  readonly isChangingPlan = signal(false);

  changeCycle(cycle: BillingCycle): void {
    this.filters.patch({ cycle });
  }

  changeInvoicesPage(event: TxTableLazyLoadEvent): void {
    this.invoicesQuery.patch(toListQuery(event));
  }

  reloadBilling(): void {
    this.billing.reload();
    this.invoices.reload();
  }

  reloadInvoices(): void {
    this.invoices.reload();
  }

  exportInvoices(): Promise<BillingInvoice[]> {
    return firstValueFrom(
      this.settingsApiService
        .listInvoices({ ...this.invoicesQuery.value(), page: 1, limit: BILLING_EXPORT_LIMIT })
        .pipe(map((page) => page.items)),
    );
  }

  changePlan(change: BillingPlanChange): Observable<BillingOverview> {
    this.isChangingPlan.set(true);
    return this.settingsApiService.changePlan(change).pipe(
      tap((billing) => {
        this.billing.set(billing);
        this.txToastService.success(this.planChangedToast());
      }),
      catchError((error: unknown) => {
        this.apiErrorsService.toast(error);
        return EMPTY;
      }),
      finalize(() => this.isChangingPlan.set(false)),
    );
  }
}
