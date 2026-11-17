import { ChangeDetectionStrategy, Component, computed, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { chartMonthLabels } from '@moss-pages/shared/charts';
import {
  TxChartAnnotation,
  TxChartCurve,
  TxChartLegendVariant,
  TxChartSeries,
  TxChartValueFormat,
} from '@tectra-ng/charts/core';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxLineChart } from '@tectra-ng/charts/line';
import { TxRangeAreaChart, TxRangeSeries } from '@tectra-ng/charts/range-area';
import { TxRankChart, TxRankSeries } from '@tectra-ng/charts/rank-line';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxSparkline } from '@tectra-ng/ui/sparkline';
import { TxTabs, TxTabValue } from '@tectra-ng/ui/tabs';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { MS_IN_WEEK } from '@tectra-ng/utils/date';
import {
  TRENDS_CURVES,
  TRENDS_FIRST_WEEK,
  TRENDS_FORECAST_ACTUAL,
  TRENDS_FORECAST_EXPECTED,
  TRENDS_FORECAST_HIGH,
  TRENDS_FORECAST_LOW,
  TRENDS_FORECAST_SCALE,
  TRENDS_RANK_WEEKS,
  TRENDS_RANKING,
  TRENDS_SIGNUP_TARGET,
  TRENDS_SIGNUPS,
  TRENDS_SPARKLINES,
  TRENDS_WEEKS,
} from '../../data/charts-trends.data';
import {
  GALLERY_CHART_CURRENCY,
  GALLERY_CHART_HEIGHT,
  GALLERY_CHART_HERO_HEIGHT,
  GALLERY_CHART_HERO_SKELETON,
  GALLERY_CHART_LEGEND_VARIANTS,
  GALLERY_CHART_MONTHS,
  GALLERY_CHART_SKELETON,
} from '../../data/gallery-charts.data';
import { GALLERY_CHARTS_SCOPE } from '../../data/gallery-charts-scope.data';
import { pickOption } from '../../functions/pick-option';
import { tabItems } from '../../functions/tab-items';
import { weeklyValues } from '../../functions/weekly-values';

@Component({
  selector: 'moss-charts-trends',
  imports: [
    FormsModule,
    TranslocoDirective,
    GallerySectionComponent,
    TxLineChart,
    TxRangeAreaChart,
    TxRankChart,
    TxSkeleton,
    TxSparkline,
    TxTabs,
    TxToggleSwitch,
  ],
  templateUrl: './charts-trends.component.html',
  styleUrl: './charts-trends.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsTrendsComponent {
  private txLocaleService = inject(TxLocaleService);

  private texts = translateObjectSignal('trends', {}, GALLERY_CHARTS_SCOPE);
  private options = translateObjectSignal('options', {}, GALLERY_CHARTS_SCOPE);

  protected readonly height = GALLERY_CHART_HEIGHT;
  protected readonly heroHeight = GALLERY_CHART_HERO_HEIGHT;
  protected readonly skeleton = GALLERY_CHART_SKELETON;
  protected readonly heroSkeleton = GALLERY_CHART_HERO_SKELETON;
  protected readonly sparklines = TRENDS_SPARKLINES;
  protected readonly maxRank = TRENDS_RANKING.length;

  protected readonly curve = signal<TxChartCurve>('smooth');
  protected readonly area = signal(true);
  protected readonly stacked = signal(false);
  protected readonly brush = signal(false);
  protected readonly edges = signal(true);
  protected readonly legendVariant = signal<TxChartLegendVariant>('pill');

  protected readonly curveTabs = computed(() => tabItems(TRENDS_CURVES, this.options()['curves']));
  protected readonly legendTabs = computed(() =>
    tabItems(GALLERY_CHART_LEGEND_VARIANTS, this.options()['legends']),
  );
  protected readonly weeks = computed(() => {
    const first = Date.parse(TRENDS_FIRST_WEEK);
    return Array.from({ length: TRENDS_WEEKS }, (_, week) => new Date(first + week * MS_IN_WEEK));
  });
  protected readonly signupSeries = computed<TxChartSeries[]>(() =>
    TRENDS_SIGNUPS.map((series) => ({
      name: this.texts()['sources']?.[series.key] ?? '',
      data: weeklyValues(series, TRENDS_WEEKS),
    })),
  );
  protected readonly signupAnnotations = computed<TxChartAnnotation[]>(() =>
    this.stacked()
      ? [
          {
            type: 'y-line',
            y: TRENDS_SIGNUP_TARGET,
            label: this.texts()['goal'] ?? '',
            tone: 'success',
          },
        ]
      : [],
  );
  protected readonly months = computed(() =>
    chartMonthLabels(GALLERY_CHART_MONTHS, this.txLocaleService.locale().intl),
  );
  protected readonly forecastSeries = computed<TxRangeSeries[]>(() => {
    const scale = (values: readonly (number | null)[]) =>
      values.map((value) => (value === null ? null : value * TRENDS_FORECAST_SCALE));
    const actual = scale(TRENDS_FORECAST_ACTUAL);
    return [
      { name: this.texts()['actual'] ?? '', low: actual, high: actual, line: actual },
      {
        name: this.texts()['expected'] ?? '',
        low: scale(TRENDS_FORECAST_LOW),
        high: scale(TRENDS_FORECAST_HIGH),
        line: scale(TRENDS_FORECAST_EXPECTED),
      },
    ];
  });
  protected readonly moneyFormat = computed<TxChartValueFormat>(() => ({
    currency: GALLERY_CHART_CURRENCY,
    currencyDisplay: 'narrowSymbol',
  }));
  protected readonly rankSeries = computed<TxRankSeries[]>(() =>
    TRENDS_RANKING.map((person) => ({
      name: person.name,
      points: person.ranks.map((rank, index) => ({ time: TRENDS_RANK_WEEKS[index], rank })),
    })),
  );

  changeCurve(value: TxTabValue | undefined): void {
    const curve = pickOption(TRENDS_CURVES, value);
    if (curve) {
      this.curve.set(curve);
    }
  }

  changeLegend(value: TxTabValue | undefined): void {
    const variant = pickOption(GALLERY_CHART_LEGEND_VARIANTS, value);
    if (variant) {
      this.legendVariant.set(variant);
    }
  }
}
