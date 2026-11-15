import { Injectable, computed, inject, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { SalesReport, SalesReportApiService, SalesReportPeriod } from '@moss-api/sales-report';
import { SALES_REPORT_INITIAL_FILTERS } from '../data/sales-report.data';

@Injectable()
export class SalesReportService {
  private salesReportApiService = inject(SalesReportApiService);

  readonly filters = txFilterState({
    key: 'moss.sales-report.filters',
    initial: SALES_REPORT_INITIAL_FILTERS,
    url: true,
  });

  readonly report = rxResource({
    params: () => this.filters.value(),
    stream: ({ params }) => this.salesReportApiService.getSalesReport(params),
  });

  readonly salesReport = linkedSignal<SalesReport | undefined, SalesReport | undefined>({
    source: () => (this.report.hasValue() ? this.report.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly isEmpty = computed(() => !!this.salesReport() && !this.salesReport()?.plan.length);

  changePeriod(period: SalesReportPeriod): void {
    this.filters.patch({ period });
  }

  reloadSalesReport(): void {
    this.report.reload();
  }
}
