import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxChartAnnotation } from '@tectra-ng/charts/core';
import { TxComboChart, TxComboChartSeries } from '@tectra-ng/charts/combo';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { SalesGranularity, SalesPlanPoint } from '@moss-api/sales-report';
import { chartMoneyFormat } from '@moss-pages/shared/charts';
import { SALES_DEALS_AXIS_STEP, SALES_PLAN_CHART_HEIGHT } from '../../data/sales-report.data';
import { SALES_REPORT_SCOPE } from '../../data/sales-report-scope.data';
import { salesBucketLabels } from '../../functions/sales-bucket-labels';

@Component({
  selector: 'moss-sales-plan',
  imports: [TranslocoDirective, TxComboChart, TxCard],
  templateUrl: './sales-plan.component.html',
  styleUrl: './sales-plan.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesPlanComponent {
  private txLocaleService = inject(TxLocaleService);

  private texts = translateObjectSignal('plan', {}, SALES_REPORT_SCOPE);

  readonly points = input.required<SalesPlanPoint[]>();
  readonly granularity = input.required<SalesGranularity>();
  readonly today = input.required<string>();
  readonly currency = input.required<string>();
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly height = SALES_PLAN_CHART_HEIGHT;
  protected readonly categories = computed(() =>
    salesBucketLabels(
      this.points().map((point) => point.start),
      this.granularity(),
      this.txLocaleService.locale().intl,
    ),
  );
  protected readonly series = computed<TxComboChartSeries[]>(() => [
    {
      name: this.texts()?.['won'] ?? '',
      type: 'column',
      data: this.points().map((point) => point.won),
    },
    {
      name: this.texts()?.['plan'] ?? '',
      type: 'line',
      data: this.points().map((point) => point.plan),
    },
    {
      name: this.texts()?.['deals'] ?? '',
      type: 'line',
      axis: 'secondary',
      data: this.points().map((point) => point.deals),
    },
  ]);
  protected readonly annotations = computed<TxChartAnnotation[]>(() => {
    const today = Date.parse(this.today());
    const index = this.points().reduce(
      (found, point, pointIndex) => (Date.parse(point.start) <= today ? pointIndex : found),
      -1,
    );
    const category = this.categories()[index];
    return category
      ? [{ type: 'x-line', x: category, label: this.texts()?.['today'] ?? '', tone: 'neutral' }]
      : [];
  });
  protected readonly dealsMax = computed(() => {
    const most = Math.max(0, ...this.points().map((point) => point.deals ?? 0));
    return Math.max(
      SALES_DEALS_AXIS_STEP,
      Math.ceil((most * 1.25) / SALES_DEALS_AXIS_STEP) * SALES_DEALS_AXIS_STEP,
    );
  });
  protected readonly valueFormat = computed(() =>
    chartMoneyFormat(this.txLocaleService.locale().intl, this.currency()),
  );
}
