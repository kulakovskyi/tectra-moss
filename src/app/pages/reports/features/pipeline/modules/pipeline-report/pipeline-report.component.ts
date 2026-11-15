import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSelect } from '@tectra-ng/ui/select';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { providePipelineReportScope } from '../../providers/transloco.provider';
import { PipelineReportService } from '../../services/pipeline-report.service';
import { PipelineOwnerOption } from '../../types/pipeline-owner-option.interface';
import { PipelineDealMixComponent } from '../pipeline-deal-mix/pipeline-deal-mix.component';
import { PipelineFlowsComponent } from '../pipeline-flows/pipeline-flows.component';
import { PipelineFunnelComponent } from '../pipeline-funnel/pipeline-funnel.component';
import { PipelineRegionsComponent } from '../pipeline-regions/pipeline-regions.component';
import { PipelineReportSkeletonComponent } from '../pipeline-report-skeleton/pipeline-report-skeleton.component';
import { PipelineSourcesComponent } from '../pipeline-sources/pipeline-sources.component';

@Component({
  selector: 'moss-pipeline-report',
  imports: [
    FormsModule,
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSelect,
    TxSkeleton,
    ErrorMessagePipe,
    PipelineDealMixComponent,
    PipelineFlowsComponent,
    PipelineFunnelComponent,
    PipelineRegionsComponent,
    PipelineReportSkeletonComponent,
    PipelineSourcesComponent,
  ],
  providers: [providePipelineReportScope(), PipelineReportService],
  templateUrl: './pipeline-report.component.html',
  styleUrl: './pipeline-report.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PipelineReportComponent {
  private pipelineReportService = inject(PipelineReportService);

  protected readonly filters = this.pipelineReportService.filters;
  protected readonly report = this.pipelineReportService.report;
  protected readonly pipelineReport = this.pipelineReportService.pipelineReport;
  protected readonly isEmpty = this.pipelineReportService.isEmpty;
  protected readonly ownerOptions = computed<PipelineOwnerOption[]>(() =>
    (this.pipelineReportService.owners.hasValue()
      ? this.pipelineReportService.owners.value()
      : []
    ).map((owner) => ({ label: owner.name, value: owner.id })),
  );

  changeOwner(ownerId: string | null): void {
    this.pipelineReportService.changeOwner(ownerId);
  }

  reloadPipelineReport(): void {
    this.pipelineReportService.reloadPipelineReport();
  }
}
