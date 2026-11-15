import { Injectable, computed, inject, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { TeamReport, TeamReportApiService, TeamReportPeriod } from '@moss-api/team-report';
import { TEAM_REPORT_INITIAL_FILTERS } from '../data/team-report.data';

@Injectable()
export class TeamReportService {
  private teamReportApiService = inject(TeamReportApiService);

  readonly filters = txFilterState({
    key: 'moss.team-report.filters',
    initial: TEAM_REPORT_INITIAL_FILTERS,
    url: true,
  });

  readonly report = rxResource({
    params: () => this.filters.value().period,
    stream: ({ params }) => this.teamReportApiService.getTeamReport(params),
  });

  private readonly lastReport = linkedSignal<TeamReport | undefined, TeamReport | undefined>({
    source: () => (this.report.hasValue() ? this.report.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly teamReport = this.lastReport.asReadonly();
  readonly period = computed(() => this.filters.value().period);
  readonly isEmpty = computed(() => this.lastReport()?.reps.length === 0);

  changePeriod(period: TeamReportPeriod): void {
    this.filters.patch({ period });
  }

  reloadTeamReport(): void {
    this.report.reload();
  }
}
