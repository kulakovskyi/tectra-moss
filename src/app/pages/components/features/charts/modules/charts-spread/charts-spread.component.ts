import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { translateObjectSignal, TranslocoDirective, TranslocoService } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { chartMoneyFormat } from '@moss-pages/shared/charts';
import { MossTranslationScope } from '@moss-pages/shared/i18n';
import { TxBoxplotChart, TxBoxplotSeries } from '@tectra-ng/charts/boxplot';
import { TxCandle, TxCandlestickChart, TxCandlestickVariant } from '@tectra-ng/charts/candlestick';
import { TxChartAnnotation, TxChartSeries } from '@tectra-ng/charts/core';
import {
  TxHeatmap,
  TxHeatmapColumnGroup,
  TxHeatmapLabels,
  TxHeatmapLegendItem,
  TxHeatmapRow,
} from '@tectra-ng/charts/heatmap';
import { TxRadarChart, TxRadarChartShape } from '@tectra-ng/charts/radar';
import { TxScatterChart, TxScatterSeries } from '@tectra-ng/charts/scatter';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTabs, TxTabValue } from '@tectra-ng/ui/tabs';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { MS_IN_DAY, MS_IN_HOUR } from '@tectra-ng/utils/date';
import {
  SPREAD_CANDLE_VARIANTS,
  SPREAD_CANDLES,
  SPREAD_DEALS,
  SPREAD_HEATMAP_FIRST_MONDAY,
  SPREAD_HEATMAP_HOURS,
  SPREAD_HEATMAP_MAX,
  SPREAD_HEATMAP_MORNING_END,
  SPREAD_HEATMAP_OPENS,
  SPREAD_HEATMAP_STEPS,
  SPREAD_RADAR_SHAPES,
  SPREAD_RESPONSE_TIMES,
  SPREAD_SKILL_MAX,
  SPREAD_SKILL_SCORES,
  SPREAD_SKILLS,
} from '../../data/charts-spread.data';
import {
  GALLERY_CHART_CURRENCY,
  GALLERY_CHART_HEIGHT,
  GALLERY_CHART_SKELETON,
} from '../../data/gallery-charts.data';
import { GALLERY_CHARTS_SCOPE } from '../../data/gallery-charts-scope.data';
import { pickOption } from '../../functions/pick-option';
import { tabItems } from '../../functions/tab-items';

@Component({
  selector: 'moss-charts-spread',
  imports: [
    FormsModule,
    TranslocoDirective,
    GallerySectionComponent,
    TxBoxplotChart,
    TxCandlestickChart,
    TxHeatmap,
    TxRadarChart,
    TxScatterChart,
    TxSkeleton,
    TxTabs,
    TxToggleSwitch,
  ],
  templateUrl: './charts-spread.component.html',
  styleUrl: './charts-spread.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsSpreadComponent {
  private txLocaleService = inject(TxLocaleService);
  private translocoService = inject(TranslocoService);

  private texts = translateObjectSignal('spread', {}, GALLERY_CHARTS_SCOPE);
  private options = translateObjectSignal('options', {}, GALLERY_CHARTS_SCOPE);

  protected readonly height = GALLERY_CHART_HEIGHT;
  protected readonly skeleton = GALLERY_CHART_SKELETON;
  protected readonly heatmapSteps = SPREAD_HEATMAP_STEPS;
  protected readonly heatmapMax = SPREAD_HEATMAP_MAX;
  protected readonly skillMax = SPREAD_SKILL_MAX;

  protected readonly trendLine = signal(true);
  protected readonly candleVariant = signal<TxCandlestickVariant>('candle');
  protected readonly volume = signal(true);
  protected readonly outliers = signal(true);
  protected readonly radarShape = signal<TxRadarChartShape>('polygon');
  protected readonly radarFill = signal(true);

  protected readonly candleTabs = computed(() =>
    tabItems(SPREAD_CANDLE_VARIANTS, this.options()['candles']),
  );
  protected readonly radarTabs = computed(() =>
    tabItems(SPREAD_RADAR_SHAPES, this.options()['shapes']),
  );
  protected readonly intl = computed(() => this.txLocaleService.locale().intl);
  protected readonly moneyFormat = computed(() =>
    chartMoneyFormat(this.intl(), GALLERY_CHART_CURRENCY),
  );
  protected readonly deals = computed<TxScatterSeries[]>(() =>
    SPREAD_DEALS.map((rep) => ({
      name: rep.name,
      data: rep.deals.map((deal) => ({
        x: deal.cycleDays,
        y: deal.amount,
        size: deal.meetings,
        label: deal.company,
      })),
    })),
  );
  protected readonly dealAnnotations = computed<TxChartAnnotation[]>(() => {
    const deals = SPREAD_DEALS.flatMap((rep) => rep.deals);
    const average = deals.reduce((sum, deal) => sum + deal.amount, 0) / deals.length;
    return [{ type: 'y-line', y: average, label: this.texts()['average'] ?? '', tone: 'info' }];
  });
  protected readonly candles = computed<TxCandle[]>(() => {
    const format = new Intl.DateTimeFormat(this.intl(), {
      day: 'numeric',
      month: 'short',
      timeZone: 'UTC',
    });
    return SPREAD_CANDLES.map((candle) => ({
      x: format.format(new Date(candle.week)),
      open: candle.open,
      high: candle.high,
      low: candle.low,
      close: candle.close,
      volume: candle.deals,
    }));
  });
  protected readonly channels = computed(() =>
    SPREAD_RESPONSE_TIMES.map((channel) => this.texts()['channels']?.[channel.key] ?? ''),
  );
  protected readonly responseTimes = computed<TxBoxplotSeries[]>(() => [
    {
      name: this.texts()['thisMonth'] ?? '',
      data: SPREAD_RESPONSE_TIMES.map((channel) => channel.current),
    },
    {
      name: this.texts()['lastMonth'] ?? '',
      data: SPREAD_RESPONSE_TIMES.map((channel) => channel.previous),
    },
  ]);
  protected readonly heatmapGroups = computed<TxHeatmapColumnGroup[]>(() => {
    const time = new Intl.DateTimeFormat(this.intl(), { hour: 'numeric', timeZone: 'UTC' });
    const column = (hour: number) => ({
      key: String(hour),
      label: time.format(hour * MS_IN_HOUR),
    });
    return [
      {
        key: 'morning',
        label: this.texts()['morning'] ?? '',
        columns: SPREAD_HEATMAP_HOURS.filter((hour) => hour < SPREAD_HEATMAP_MORNING_END).map(
          column,
        ),
      },
      {
        key: 'afternoon',
        label: this.texts()['afternoon'] ?? '',
        columns: SPREAD_HEATMAP_HOURS.filter((hour) => hour >= SPREAD_HEATMAP_MORNING_END).map(
          column,
        ),
      },
    ];
  });
  protected readonly heatmapRows = computed<TxHeatmapRow[]>(() => {
    const ready = Boolean(this.texts()['tooltip']);
    const first = Date.parse(SPREAD_HEATMAP_FIRST_MONDAY);
    const weekday = new Intl.DateTimeFormat(this.intl(), { weekday: 'short', timeZone: 'UTC' });
    const longWeekday = new Intl.DateTimeFormat(this.intl(), { weekday: 'long', timeZone: 'UTC' });
    const time = new Intl.DateTimeFormat(this.intl(), {
      hour: 'numeric',
      minute: '2-digit',
      timeZone: 'UTC',
    });
    return SPREAD_HEATMAP_OPENS.map((day, dayIndex) => {
      const date = first + dayIndex * MS_IN_DAY;
      return {
        key: String(dayIndex),
        label: weekday.format(date),
        cells: day.map((count, hourIndex) => ({
          value: count,
          tooltip: ready
            ? this.translocoService.translate(
                `${MossTranslationScope.GalleryCharts}.spread.tooltip`,
                {
                  day: longWeekday.format(date),
                  hour: time.format(SPREAD_HEATMAP_HOURS[hourIndex] * MS_IN_HOUR),
                  count,
                },
              )
            : undefined,
        })),
      };
    });
  });
  protected readonly heatmapLegend = computed<TxHeatmapLegendItem[]>(() => {
    const step = SPREAD_HEATMAP_MAX / SPREAD_HEATMAP_STEPS;
    return Array.from({ length: SPREAD_HEATMAP_STEPS }, (_, index) => ({
      value: step * (index + 1),
      label: `${step * index + 1}–${step * (index + 1)}`,
    }));
  });
  protected readonly heatmapLabels = computed<Partial<TxHeatmapLabels>>(() => ({
    rowHeader: this.texts()['day'] ?? '',
    empty: this.texts()['none'] ?? '',
    region: this.texts()['heatmap']?.['title'] ?? '',
  }));
  protected readonly skills = computed(() =>
    SPREAD_SKILLS.map((skill) => this.texts()['skills']?.[skill] ?? ''),
  );
  protected readonly skillSeries = computed<TxChartSeries[]>(() =>
    SPREAD_SKILL_SCORES.map((rep) => ({ name: rep.name, data: rep.values })),
  );

  changeCandleVariant(value: TxTabValue | undefined): void {
    const variant = pickOption(SPREAD_CANDLE_VARIANTS, value);
    if (variant) {
      this.candleVariant.set(variant);
    }
  }

  changeRadarShape(value: TxTabValue | undefined): void {
    const shape = pickOption(SPREAD_RADAR_SHAPES, value);
    if (shape) {
      this.radarShape.set(shape);
    }
  }
}
