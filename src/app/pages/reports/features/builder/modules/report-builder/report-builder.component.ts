import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { provideReportBuilderScope } from '../../providers/transloco.provider';
import { ReportBuilderService } from '../../services/report-builder.service';
import { ReportBuilderChartComponent } from '../report-builder-chart/report-builder-chart.component';
import { ReportBuilderControlsComponent } from '../report-builder-controls/report-builder-controls.component';
import { ReportBuilderSkeletonComponent } from '../report-builder-skeleton/report-builder-skeleton.component';
import { ReportBuilderSummaryComponent } from '../report-builder-summary/report-builder-summary.component';

@Component({
  selector: 'moss-report-builder',
  imports: [
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    ErrorMessagePipe,
    ReportBuilderChartComponent,
    ReportBuilderControlsComponent,
    ReportBuilderSkeletonComponent,
    ReportBuilderSummaryComponent,
  ],
  providers: [provideReportBuilderScope(), ReportBuilderService],
  templateUrl: './report-builder.component.html',
  styleUrl: './report-builder.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportBuilderComponent {
  private reportBuilderService = inject(ReportBuilderService);

  protected readonly report = this.reportBuilderService.report;
  protected readonly reportLoad = this.reportBuilderService.reportLoad;
  protected readonly isEmpty = this.reportBuilderService.isEmpty;
  protected readonly filters = this.reportBuilderService.filters;

  resetReport(): void {
    this.reportBuilderService.resetReport();
  }

  reloadReport(): void {
    this.reportBuilderService.reloadReport();
  }
}
