import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxColumnChart } from '@tectra-ng/charts/column';
import { TxChartSeries, TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxLineChart } from '@tectra-ng/charts/line';
import { TxPieChart, TxPieData } from '@tectra-ng/charts/pie';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { TxDatePipe } from '@tectra-ng/utils/date';
import { ReportGranularity, ReportMetric } from '@moss-api/report-builder';
import { chartMoneyFormat, chartMonthLabels } from '@moss-pages/shared/charts';
import {
  REPORT_CHART_HEIGHT,
  REPORT_DAY_FORMAT,
  REPORT_WEEK_FORMAT,
} from '../../data/report-builder.data';
import { REPORT_BUILDER_SCOPE } from '../../data/report-builder-scope.data';
import { reportSegmentNames } from '../../functions/report-segment-names';
import { ReportChartType } from '../../types/report-chart-type.enum';
import { ReportLoad } from '../../types/report-load.interface';

@Component({
  selector: 'moss-report-builder-chart',
  imports: [TranslocoDirective, TxCard, TxColumnChart, TxLineChart, TxPieChart, TxDatePipe],
  templateUrl: './report-builder-chart.component.html',
  styleUrl: './report-builder-chart.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ReportBuilderChartComponent {
  private txLocaleService = inject(TxLocaleService);

  private segmentLabels = translateObjectSignal('segments', {}, REPORT_BUILDER_SCOPE);
  private metricLabels = translateObjectSignal('metrics', {}, REPORT_BUILDER_SCOPE);
  private regionLabels = translateObjectSignal('regions', {}, REPORT_BUILDER_SCOPE);
  private texts = translateObjectSignal('chart', {}, REPORT_BUILDER_SCOPE);

  readonly load = input.required<ReportLoad>();
  readonly chart = input.required<ReportChartType>();
  readonly loading = input(false);

  protected readonly ReportChartType = ReportChartType;
  protected readonly height = REPORT_CHART_HEIGHT;
  protected readonly dayFormat = REPORT_DAY_FORMAT;
  protected readonly result = computed(() => this.load().result);
  protected readonly query = computed(() => this.load().query);
  protected readonly categories = computed(() => {
    const { periods, granularity } = this.result();
    const intl = this.txLocaleService.locale().intl;
    if (granularity === ReportGranularity.Month) {
      return chartMonthLabels(periods, intl);
    }
    const format = new Intl.DateTimeFormat(intl, REPORT_WEEK_FORMAT);
    return periods.map((period) => format.format(new Date(period)));
  });
  protected readonly names = computed(() =>
    reportSegmentNames(this.result(), this.segmentLabels()),
  );
  protected readonly series = computed<TxChartSeries[]>(() =>
    this.result().segments.map((segment, index) => ({
      name: this.names()[index],
      data: segment.values,
    })),
  );
  protected readonly pieData = computed<TxPieData>(() => ({
    series: this.result().segments.map((segment) =>
      segment.values.reduce((sum, value) => sum + value, 0),
    ),
    labels: this.names(),
    title: this.metricLabels()?.[this.result().metric] ?? '',
  }));
  protected readonly valueFormat = computed<TxChartValueFormat>(() =>
    this.result().metric === ReportMetric.Revenue
      ? chartMoneyFormat(this.txLocaleService.locale().intl, this.result().currency)
      : 'integer',
  );
  protected readonly scopeLabel = computed(() => {
    const scope = this.query().scope;
    if (!scope) {
      return this.texts()?.['worldwide'] ?? '';
    }
    return (
      this.regionLabels()?.[scope] ??
      new Intl.DisplayNames(this.txLocaleService.locale().intl, { type: 'region' }).of(scope) ??
      scope
    );
  });
}
