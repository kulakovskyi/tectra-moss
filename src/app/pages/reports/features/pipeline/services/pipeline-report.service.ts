import { Injectable, computed, inject, linkedSignal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { txFilterState } from '@tectra-ng/utils/filter-state';
import { PipelineReport, PipelineReportApiService } from '@moss-api/pipeline-report';
import { PIPELINE_REPORT_INITIAL_FILTERS } from '../data/pipeline-report.data';

@Injectable()
export class PipelineReportService {
  private pipelineReportApiService = inject(PipelineReportApiService);

  readonly filters = txFilterState({
    key: 'moss.pipeline-report.filters',
    initial: PIPELINE_REPORT_INITIAL_FILTERS,
    url: true,
  });

  readonly report = rxResource({
    params: () => this.filters.value(),
    stream: ({ params }) => this.pipelineReportApiService.getPipelineReport(params),
  });

  readonly owners = rxResource({
    stream: () => this.pipelineReportApiService.listPipelineOwners(),
  });

  readonly pipelineReport = linkedSignal<PipelineReport | undefined, PipelineReport | undefined>({
    source: () => (this.report.hasValue() ? this.report.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  readonly isEmpty = computed(
    () => !!this.pipelineReport() && !this.pipelineReport()?.stages.length,
  );

  changeOwner(ownerId: string | null): void {
    this.filters.patch({ ownerId });
  }

  reloadPipelineReport(): void {
    this.report.reload();
  }
}
