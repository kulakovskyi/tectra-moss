import { Injectable, computed, inject, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { isSameValue, txFilterState } from '@tectra-ng/utils/filter-state';
import { map } from 'rxjs';
import { ReportBuilderApiService, ReportQuery } from '@moss-api/report-builder';
import { REPORT_BUILDER_INITIAL_FILTERS } from '../data/report-builder.data';
import { ReportBuilderFilters } from '../types/report-builder-filters.interface';
import { ReportLoad } from '../types/report-load.interface';

@Injectable()
export class ReportBuilderService {
  private reportBuilderApiService = inject(ReportBuilderApiService);

  readonly filters = txFilterState({
    key: 'moss.report-builder.filters',
    initial: REPORT_BUILDER_INITIAL_FILTERS,
    url: true,
  });

  private readonly query = computed<ReportQuery>(
    () => {
      const { metric, breakdown, scope, from, to } = this.filters.value();
      return { metric, breakdown, scope, from, to };
    },
    { equal: isSameValue },
  );

  readonly report = rxResource({
    params: () => this.query(),
    stream: ({ params }) =>
      this.reportBuilderApiService
        .runReport(params)
        .pipe(map((result): ReportLoad => ({ query: params, result }))),
  });

  private readonly lastLoad = linkedSignal<ReportLoad | undefined, ReportLoad | undefined>({
    source: () => (this.report.hasValue() ? this.report.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly reportLoad = computed(() => this.lastLoad());
  readonly isEmpty = computed(() => this.lastLoad()?.result.segments.length === 0);

  updateReport(patch: Partial<ReportBuilderFilters>): void {
    this.filters.patch(patch);
  }

  resetReport(): void {
    this.filters.reset();
  }

  reloadReport(): void {
    this.report.reload();
  }
}
