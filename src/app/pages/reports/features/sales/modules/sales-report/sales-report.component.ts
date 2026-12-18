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
import { SALES_REPORT_PERIODS } from '../../data/sales-report.data';
import { SALES_REPORT_SCOPE } from '../../data/sales-report-scope.data';
import { provideSalesReportScope } from '../../providers/transloco.provider';
import { SalesReportService } from '../../services/sales-report.service';
import { SalesBridgeComponent } from '../sales-bridge/sales-bridge.component';
import { SalesForecastComponent } from '../sales-forecast/sales-forecast.component';
import { SalesPlanComponent } from '../sales-plan/sales-plan.component';
import { SalesReportSkeletonComponent } from '../sales-report-skeleton/sales-report-skeleton.component';
import { SalesTargetsComponent } from '../sales-targets/sales-targets.component';
import { SalesWinRateComponent } from '../sales-win-rate/sales-win-rate.component';

@Component({
  selector: 'moss-sales-report',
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
    SalesBridgeComponent,
    SalesForecastComponent,
    SalesPlanComponent,
    SalesReportSkeletonComponent,
    SalesTargetsComponent,
    SalesWinRateComponent,
  ],
  providers: [provideSalesReportScope(), SalesReportService],
  templateUrl: './sales-report.component.html',
  styleUrl: './sales-report.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesReportComponent {
  private salesReportService = inject(SalesReportService);

  private periodTexts = translateObjectSignal('period.options', {}, SALES_REPORT_SCOPE);

  protected readonly filters = this.salesReportService.filters;
  protected readonly report = this.salesReportService.report;
  protected readonly salesReport = this.salesReportService.salesReport;
  protected readonly isEmpty = this.salesReportService.isEmpty;
  protected readonly periodTabs = computed<TxTabItem[]>(() => {
    const texts = this.periodTexts();
    return SALES_REPORT_PERIODS.map((period) => ({ value: period, label: texts?.[period] ?? '' }));
  });

  changePeriod(value: unknown): void {
    const period = SALES_REPORT_PERIODS.find((item) => item === value);
    if (period) {
      this.salesReportService.changePeriod(period);
    }
  }

  reloadSalesReport(): void {
    this.salesReportService.reloadSalesReport();
  }
}
