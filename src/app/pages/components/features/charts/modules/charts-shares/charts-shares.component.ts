import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { translateObjectSignal, TranslocoDirective } from '@jsverse/transloco';
import { GallerySectionComponent } from '@moss-pages/components/shared/gallery';
import { chartMoneyFormat } from '@moss-pages/shared/charts';
import { TxBarList, TxBarListItem } from '@tectra-ng/charts/bar-list';
import { TxFunnelChart, TxFunnelItem } from '@tectra-ng/charts/funnel';
import { TxGauge, TxGaugeBand } from '@tectra-ng/charts/gauge';
import { TxPieChart, TxPieData } from '@tectra-ng/charts/pie';
import { TxRadialBar, TxRadialBarItem } from '@tectra-ng/charts/radial-bar';
import { TxSegmentedBar, TxSegmentedBarItem } from '@tectra-ng/charts/segmented-bar';
import { TxSunburstChart, TxSunburstItem } from '@tectra-ng/charts/sunburst';
import { TxTreemap, TxTreemapItem } from '@tectra-ng/charts/treemap';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTabs, TxTabValue } from '@tectra-ng/ui/tabs';
import { TxToggleSwitch } from '@tectra-ng/ui/toggle-switch';
import { TxBreakpoints } from '@tectra-ng/utils/breakpoint';
import {
  SHARES_BAR_LIST_ALL,
  SHARES_BAR_LIST_TOP,
  SHARES_DEAL_SIZES,
  SHARES_FUNNEL,
  SHARES_GAUGE_MODES,
  SHARES_HEALTH_BANDS,
  SHARES_HEALTH_SCORE,
  SHARES_PIE_MODES,
  SHARES_QUOTA_ACHIEVED,
  SHARES_QUOTA_TARGET,
  SHARES_REGION_PRODUCTS,
  SHARES_SOURCES,
  SHARES_SPEND,
  SHARES_TOP_COMPANIES,
  SHARES_WIN_RATES,
} from '../../data/charts-shares.data';
import {
  GALLERY_CHART_CURRENCY,
  GALLERY_CHART_HEIGHT,
  GALLERY_CHART_SKELETON,
} from '../../data/gallery-charts.data';
import { GALLERY_CHARTS_SCOPE } from '../../data/gallery-charts-scope.data';
import { pickOption } from '../../functions/pick-option';
import { tabItems } from '../../functions/tab-items';
import { GalleryGaugeMode } from '../../types/gallery-gauge-mode.type';
import { GalleryPieMode } from '../../types/gallery-pie-mode.type';

@Component({
  selector: 'moss-charts-shares',
  imports: [
    FormsModule,
    TranslocoDirective,
    GallerySectionComponent,
    TxBarList,
    TxFunnelChart,
    TxGauge,
    TxPieChart,
    TxRadialBar,
    TxSegmentedBar,
    TxSkeleton,
    TxSunburstChart,
    TxTabs,
    TxToggleSwitch,
    TxTreemap,
  ],
  templateUrl: './charts-shares.component.html',
  styleUrl: './charts-shares.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ChartsSharesComponent {
  private txLocaleService = inject(TxLocaleService);
  private txBreakpoints = inject(TxBreakpoints);

  private texts = translateObjectSignal('shares', {}, GALLERY_CHARTS_SCOPE);
  private options = translateObjectSignal('options', {}, GALLERY_CHARTS_SCOPE);

  protected readonly height = GALLERY_CHART_HEIGHT;
  protected readonly skeleton = GALLERY_CHART_SKELETON;
  protected readonly quotaAchieved = SHARES_QUOTA_ACHIEVED;
  protected readonly quotaTarget = SHARES_QUOTA_TARGET;
  protected readonly healthScore = SHARES_HEALTH_SCORE;

  protected readonly legendPosition = computed(() =>
    this.txBreakpoints.isMobile() ? 'bottom' : 'right',
  );
  protected readonly pieMode = signal<GalleryPieMode>('donut');
  protected readonly gaugeMode = signal<GalleryGaugeMode>('arc');
  protected readonly conversion = signal(true);
  protected readonly colorful = signal(false);
  protected readonly topOnly = signal(true);
  protected readonly showPercent = signal(true);
  protected readonly treemapValues = signal(true);
  protected readonly sunburstLabels = signal(false);

  protected readonly pieTabs = computed(() => tabItems(SHARES_PIE_MODES, this.options()['pies']));
  protected readonly gaugeTabs = computed(() =>
    tabItems(SHARES_GAUGE_MODES, this.options()['gauges']),
  );
  protected readonly moneyFormat = computed(() =>
    chartMoneyFormat(this.txLocaleService.locale().intl, GALLERY_CHART_CURRENCY),
  );
  protected readonly donutSize = computed(() => {
    const mode = this.pieMode();
    return mode === 'pie' ? 0 : mode === 'half' ? '58%' : '64%';
  });
  protected readonly startAngle = computed(() => (this.pieMode() === 'half' ? -90 : 0));
  protected readonly endAngle = computed(() => (this.pieMode() === 'half' ? 90 : 360));
  protected readonly sources = computed<TxPieData>(() => ({
    series: SHARES_SOURCES.map((source) => source.value),
    labels: SHARES_SOURCES.map((source) => this.texts()['sources']?.[source.key] ?? ''),
  }));
  protected readonly winRates = computed<TxRadialBarItem[]>(() =>
    SHARES_WIN_RATES.map((item) => ({
      label: this.texts()['regions']?.[item.key] ?? '',
      value: item.won,
      max: item.closed,
    })),
  );
  protected readonly healthBands = computed<TxGaugeBand[]>(() =>
    SHARES_HEALTH_BANDS.map((band) => ({
      from: band.from,
      to: band.to,
      tone: band.tone,
      label: this.texts()['health']?.[band.key] ?? '',
    })),
  );
  protected readonly funnel = computed<TxFunnelItem[]>(() =>
    SHARES_FUNNEL.map((stage) => ({
      label: this.texts()['stages']?.[stage.key] ?? '',
      value: stage.value,
    })),
  );
  protected readonly companies = computed<TxBarListItem[]>(() =>
    SHARES_TOP_COMPANIES.map((company) => ({ label: company.name, value: company.value })),
  );
  protected readonly companiesLimit = computed(() =>
    this.topOnly() ? SHARES_BAR_LIST_TOP : SHARES_BAR_LIST_ALL,
  );
  protected readonly dealSizes = computed<TxSegmentedBarItem[]>(() =>
    SHARES_DEAL_SIZES.map((segment) => ({
      key: segment.key,
      label: this.texts()['sizes']?.[segment.key] ?? '',
      value: segment.value,
      tone: segment.tone,
    })),
  );
  protected readonly spend = computed<TxTreemapItem[]>(() =>
    SHARES_SPEND.map((group) => ({
      label: this.texts()['spendGroups']?.[group.key] ?? '',
      children: group.items.map((item) => ({
        label: this.texts()['spendItems']?.[item.key] ?? '',
        value: item.value,
      })),
    })),
  );
  protected readonly regionProducts = computed<TxSunburstItem[]>(() =>
    SHARES_REGION_PRODUCTS.map((region) => ({
      label: this.texts()['regions']?.[region.key] ?? '',
      children: region.items.map((item) => ({
        label: this.texts()['products']?.[item.key] ?? '',
        value: item.value,
      })),
    })),
  );

  changePieMode(value: TxTabValue | undefined): void {
    const mode = pickOption(SHARES_PIE_MODES, value);
    if (mode) {
      this.pieMode.set(mode);
    }
  }

  changeGaugeMode(value: TxTabValue | undefined): void {
    const mode = pickOption(SHARES_GAUGE_MODES, value);
    if (mode) {
      this.gaugeMode.set(mode);
    }
  }
}
