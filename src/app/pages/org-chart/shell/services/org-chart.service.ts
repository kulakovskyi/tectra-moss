import { Injectable, computed, inject, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { isSameValue, txFilterState } from '@tectra-ng/utils/filter-state';
import { OrgChart, OrgChartApiService, OrgChartQuery, SalesRegion } from '@moss-api/org-chart';
import { ORG_CHART_INITIAL_FILTERS } from '../data/org-chart.data';

@Injectable()
export class OrgChartService {
  private orgChartApiService = inject(OrgChartApiService);

  readonly filters = txFilterState({
    key: 'moss.org-chart.filters',
    initial: ORG_CHART_INITIAL_FILTERS,
    url: true,
  });

  private readonly query = computed<OrgChartQuery>(
    () => ({ region: this.filters.value().region }),
    { equal: isSameValue },
  );

  readonly orgChart = rxResource({
    params: () => this.query(),
    stream: ({ params }) => this.orgChartApiService.getOrgChart(params),
  });

  private readonly lastOrgChart = linkedSignal<OrgChart | undefined, OrgChart | undefined>({
    source: () => (this.orgChart.hasValue() ? this.orgChart.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly team = computed(() => this.lastOrgChart());
  readonly isEmpty = computed(() => this.lastOrgChart()?.people.length === 0);

  changeRegion(region: SalesRegion | null): void {
    this.filters.patch({ region });
  }

  reloadOrgChart(): void {
    this.orgChart.reload();
  }
}
