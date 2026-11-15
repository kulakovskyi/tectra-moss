import { Injectable, computed, inject, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import {
  FinanceReport,
  FinanceReportApiService,
  FinanceReportPeriod,
} from '@moss-api/finance-report';
import { FINANCE_REPORT_INITIAL_FILTERS } from '../data/finance-report.data';

@Injectable()
export class FinanceReportService {
  private financeReportApiService = inject(FinanceReportApiService);

  readonly filters = txFilterState({
    key: 'moss.finance-report.filters',
    initial: FINANCE_REPORT_INITIAL_FILTERS,
    url: true,
  });

  readonly report = rxResource({
    params: () => this.filters.value().period,
    stream: ({ params }) => this.financeReportApiService.getFinanceReport(params),
  });

  private readonly lastReport = linkedSignal<FinanceReport | undefined, FinanceReport | undefined>({
    source: () => (this.report.hasValue() ? this.report.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly financeReport = this.lastReport.asReadonly();
  readonly period = computed(() => this.filters.value().period);
  readonly isEmpty = computed(() => this.lastReport()?.weeks.length === 0);

  changePeriod(period: FinanceReportPeriod): void {
    this.filters.patch({ period });
  }

  reloadFinanceReport(): void {
    this.report.reload();
  }
}
