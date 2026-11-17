import { ChangeDetectionStrategy, Component, computed, signal, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { chartMonthLabels } from '@moss-pages/shared/charts';
import { TxBulletChart, TxBulletItem } from '@tectra-ng/charts/bullet';
import { TxColumnChart, TxColumnChartStackType } from '@tectra-ng/charts/column';
import { TxComboChart, TxComboChartSeries } from '@tectra-ng/charts/combo';
import { TxChartAnnotation, TxChartSeries, TxChartValueFormat } from '@tectra-ng/charts/core';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxWaterfallChart, TxWaterfallItem } from '@tectra-ng/charts/waterfall';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTabs, TxTabValue } from '@tectra-ng/ui/tabs';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import {
  COLUMNS_ARR_OPENING,
  COLUMNS_ARR_OPENING_COLOR,
  COLUMNS_ARR_STEPS,
  COLUMNS_BOOKINGS,
  COLUMNS_BULLET_RANGES,
  COLUMNS_CUSTOMERS_LOST,
  COLUMNS_CUSTOMERS_WON,
  COLUMNS_DEALS_WON,
  COLUMNS_MODES,
  COLUMNS_QUARTERS,
  COLUMNS_QUOTAS,
  COLUMNS_REVENUE_PLAN,
  COLUMNS_REVENUE_WON,
} from '../../data/charts-columns.data';
import {
  GALLERY_CHART_CURRENCY,
  GALLERY_CHART_HEIGHT,
  GALLERY_CHART_MONTHS,
  GALLERY_CHART_SKELETON,
} from '../../data/gallery-charts.data';
import { GALLERY_CHARTS_SCOPE } from '../../data/gallery-charts-scope.data';
import { pickOption } from '../../functions/pick-option';
import { tabItems } from '../../functions/tab-items';
import { GalleryColumnMode } from '../../types/gallery-column-mode.type';

@Component({
  selector: 'moss-charts-columns',
  imports: [
    FormsModule,
    TranslocoDirective,
    GallerySectionComponent,
    TxBulletChart,
    TxColumnChart,
    TxComboChart,
    TxSkeleton,
    TxTabs,
    TxToggleSwitch,
    TxWaterfallChart,
  ],
  templateUrl: './charts-columns.component.html',
  styleUrl: './charts-columns.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsColumnsComponent {
  private txLocaleService = inject(TxLocaleService);

  private texts = translateObjectSignal('columns', {}, GALLERY_CHARTS_SCOPE);
  private options = translateObjectSignal('options', {}, GALLERY_CHARTS_SCOPE);

  protected readonly height = GALLERY_CHART_HEIGHT;
  protected readonly skeleton = GALLERY_CHART_SKELETON;

  protected readonly mode = signal<GalleryColumnMode>('grouped');
  protected readonly horizontal = signal(false);
  protected readonly dataLabels = signal(false);
  protected readonly markers = signal(true);
  protected readonly connectors = signal(true);
  protected readonly waterfallLabels = signal(true);

  protected readonly modeTabs = computed(() => tabItems(COLUMNS_MODES, this.options()['modes']));
  protected readonly intl = computed(() => this.txLocaleService.locale().intl);
  protected readonly moneyFormat = computed<TxChartValueFormat>(() => ({
    currency: GALLERY_CHART_CURRENCY,
    currencyDisplay: 'narrowSymbol',
  }));
  protected readonly stacked = computed(() => this.mode() !== 'grouped');
  protected readonly stackType = computed<TxColumnChartStackType>(() =>
    this.mode() === 'percent' ? '100%' : 'normal',
  );
  protected readonly bookingsFormat = computed(() =>
    this.mode() === 'percent' ? 'percent' : this.moneyFormat(),
  );
  protected readonly quarters = computed(() =>
    COLUMNS_QUARTERS.map((quarter) => this.texts()['quarters']?.[quarter] ?? ''),
  );
  protected readonly bookings = computed<TxChartSeries[]>(() =>
    COLUMNS_BOOKINGS.map((series) => ({
      name: this.texts()['bookings']?.[series.key] ?? '',
      data: series.values,
    })),
  );
  protected readonly months = computed(() => chartMonthLabels(GALLERY_CHART_MONTHS, this.intl()));
  protected readonly customers = computed<TxChartSeries[]>(() => [
    { name: this.texts()['won'] ?? '', data: COLUMNS_CUSTOMERS_WON },
    { name: this.texts()['lost'] ?? '', data: COLUMNS_CUSTOMERS_LOST },
  ]);
  protected readonly plan = computed<TxComboChartSeries[]>(() => [
    { name: this.texts()['revenue'] ?? '', type: 'column', data: COLUMNS_REVENUE_WON },
    { name: this.texts()['plan'] ?? '', type: 'line', data: COLUMNS_REVENUE_PLAN },
    { name: this.texts()['deals'] ?? '', type: 'line', axis: 'secondary', data: COLUMNS_DEALS_WON },
  ]);
  protected readonly planAnnotations = computed<TxChartAnnotation[]>(() => [
    {
      type: 'x-band',
      from: this.months()[9],
      to: this.months()[11],
      label: this.texts()['quarterEnd'] ?? '',
      tone: 'info',
    },
  ]);
  protected readonly bridge = computed<TxWaterfallItem[]>(() => [
    {
      label: this.texts()['arr']?.['opening'] ?? '',
      value: COLUMNS_ARR_OPENING,
      color: COLUMNS_ARR_OPENING_COLOR,
    },
    ...COLUMNS_ARR_STEPS.map((step) => ({
      label: this.texts()['arr']?.[step.key] ?? '',
      value: step.value,
    })),
    { label: this.texts()['arr']?.['closing'] ?? '', total: true },
  ]);
  protected readonly quotas = computed<TxBulletItem[]>(() =>
    COLUMNS_QUOTAS.map((rep) => ({
      label: rep.name,
      value: rep.won,
      target: rep.target,
      ranges: COLUMNS_BULLET_RANGES.map((share) => rep.target * share),
    })),
  );

  changeMode(value: TxTabValue | undefined): void {
    const mode = pickOption(COLUMNS_MODES, value);
    if (mode) {
      this.mode.set(mode);
    }
  }
}
