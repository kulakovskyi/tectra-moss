import { TxSelectButton } from '@tectra-ng/ui/select-button';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTabItem } from '@tectra-ng/ui/tabs';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { FINANCE_REPORT_PERIODS } from '../../data/finance-report.data';
import { FINANCE_REPORT_SCOPE } from '../../data/finance-report-scope.data';
import { isFinanceReportPeriod } from '../../functions/is-finance-report-period';
import { provideFinanceReportScope } from '../../providers/transloco.provider';
import { FinanceReportService } from '../../services/finance-report.service';
import { FinanceCashFlowComponent } from '../finance-cash-flow/finance-cash-flow.component';
import { FinanceDealFlowComponent } from '../finance-deal-flow/finance-deal-flow.component';
import { FinanceRegionsComponent } from '../finance-regions/finance-regions.component';
import { FinanceReportSkeletonComponent } from '../finance-report-skeleton/finance-report-skeleton.component';
import { FinanceSpendComponent } from '../finance-spend/finance-spend.component';

@Component({
  selector: 'moss-finance-report',
  imports: [
    TxSelectButton,
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    ErrorMessagePipe,
    FinanceCashFlowComponent,
    FinanceDealFlowComponent,
    FinanceRegionsComponent,
    FinanceReportSkeletonComponent,
    FinanceSpendComponent,
  ],
  providers: [provideFinanceReportScope(), FinanceReportService],
  templateUrl: './finance-report.component.html',
  styleUrl: './finance-report.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FinanceReportComponent {
  private financeReportService = inject(FinanceReportService);

  private periodLabels = translateObjectSignal('periods', {}, FINANCE_REPORT_SCOPE);

  protected readonly report = this.financeReportService.report;
  protected readonly financeReport = this.financeReportService.financeReport;
  protected readonly period = this.financeReportService.period;
  protected readonly isEmpty = this.financeReportService.isEmpty;
  protected readonly periodTabs = computed<TxTabItem[]>(() =>
    FINANCE_REPORT_PERIODS.map((period) => ({
      value: period,
      label: this.periodLabels()[period] ?? '',
    })),
  );

  changePeriod(value: unknown): void {
    if (isFinanceReportPeriod(value)) {
      this.financeReportService.changePeriod(value);
    }
  }

  reloadFinanceReport(): void {
    this.financeReportService.reloadFinanceReport();
  }
}
