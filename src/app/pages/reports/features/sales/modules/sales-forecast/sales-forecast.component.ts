import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxChartAnnotation, TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxRangeAreaChart, TxRangeSeries } from '@tectra-ng/charts/range-area';
import { TxCard } from '@tectra-ng/ui/card';
import { SalesForecastPoint } from '@moss-api/sales-report';
import { SALES_CHART_HEIGHT } from '../../data/sales-report.data';
import { SALES_REPORT_SCOPE } from '../../data/sales-report-scope.data';

@Component({
  selector: 'moss-sales-forecast',
  imports: [TranslocoDirective, TxRangeAreaChart, TxCard],
  templateUrl: './sales-forecast.component.html',
  styleUrl: './sales-forecast.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SalesForecastComponent {
  private texts = translateObjectSignal('forecast', {}, SALES_REPORT_SCOPE);

  readonly points = input.required<SalesForecastPoint[]>();
  readonly today = input.required<string>();
  readonly currency = input.required<string>();
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly height = SALES_CHART_HEIGHT;
  protected readonly categories = computed(() =>
    this.points().map((point) => new Date(point.month)),
  );
  protected readonly series = computed<TxRangeSeries[]>(() => {
    const actual = this.points().map((point) => point.actual);
    return [
      { name: this.texts()?.['actual'] ?? '', low: actual, high: actual, line: actual },
      {
        name: this.texts()?.['expected'] ?? '',
        low: this.points().map((point) => point.low),
        high: this.points().map((point) => point.high),
        line: this.points().map((point) => point.expected),
      },
    ];
  });
  protected readonly annotations = computed<TxChartAnnotation[]>(() => [
    {
      type: 'x-line',
      x: new Date(this.today()),
      label: this.texts()?.['today'] ?? '',
      tone: 'neutral',
    },
  ]);
  protected readonly valueFormat = computed<TxChartValueFormat>(() => ({
    currency: this.currency(),
    currencyDisplay: 'narrowSymbol',
  }));
}
