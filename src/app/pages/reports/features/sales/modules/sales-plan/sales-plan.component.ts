import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
  inject,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxChartAnnotation, TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxComboChart, TxComboChartSeries } from '@tectra-ng/charts/combo';
import { TxCard } from '@tectra-ng/ui/card';
import { SalesGranularity, SalesPlanPoint } from '@moss-api/sales-report';
import { SALES_PLAN_CHART_HEIGHT } from '../../data/sales-report.data';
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
  protected readonly valueFormat = computed<TxChartValueFormat>(() => ({
    currency: this.currency(),
    currencyDisplay: 'narrowSymbol',
  }));
}
