import { ChangeDetectionStrategy, Component, computed, input, inject } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxChartSeries, TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxLineChart } from '@tectra-ng/charts/line';
import { TxCard } from '@tectra-ng/ui/card';
import { DashboardRevenueMonth } from '@moss-api/dashboard';
import { chartMonthLabels } from '@moss-pages/shared/charts';
import { DASHBOARD_CHART_HEIGHT } from '../../data/dashboard.data';
import { DASHBOARD_SCOPE } from '../../data/dashboard-scope.data';

@Component({
  selector: 'moss-dashboard-revenue',
  imports: [TranslocoDirective, TxLineChart, TxCard],
  templateUrl: './dashboard-revenue.component.html',
  styleUrl: './dashboard-revenue.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DashboardRevenueComponent {
  private txLocaleService = inject(TxLocaleService);

  private texts = translateObjectSignal('revenue', {}, DASHBOARD_SCOPE);

  readonly months = input.required<DashboardRevenueMonth[]>();
  readonly currency = input.required<string>();

  protected readonly height = DASHBOARD_CHART_HEIGHT;
  protected readonly categories = computed(() =>
    chartMonthLabels(
      this.months().map((month) => month.month),
      this.txLocaleService.locale().intl,
    ),
  );
  protected readonly series = computed<TxChartSeries[]>(() => [
    { name: this.texts()?.['actual'] ?? '', data: this.months().map((month) => month.revenue) },
    { name: this.texts()?.['target'] ?? '', data: this.months().map((month) => month.target) },
  ]);
  protected readonly valueFormat = computed<TxChartValueFormat>(() => ({
    currency: this.currency(),
    currencyDisplay: 'narrowSymbol',
  }));
}
