import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxSunburstChart, TxSunburstItem } from '@tectra-ng/charts/sunburst';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { PipelineRegionValue } from '@moss-api/pipeline-report';
import { chartMoneyFormat } from '@moss-pages/shared/charts';
import { PIPELINE_CHART_HEIGHT } from '../../data/pipeline-report.data';
import { PIPELINE_REPORT_SCOPE } from '../../data/pipeline-report-scope.data';

@Component({
  selector: 'moss-pipeline-regions',
  imports: [TranslocoDirective, TxSunburstChart, TxCard],
  templateUrl: './pipeline-regions.component.html',
  styleUrl: './pipeline-regions.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PipelineRegionsComponent {
  private txLocaleService = inject(TxLocaleService);

  private regionTexts = translateObjectSignal('regions.names', {}, PIPELINE_REPORT_SCOPE);
  private productTexts = translateObjectSignal('regions.products', {}, PIPELINE_REPORT_SCOPE);

  readonly regions = input.required<PipelineRegionValue[]>();
  readonly currency = input.required<string>();
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly height = PIPELINE_CHART_HEIGHT;
  protected readonly data = computed<TxSunburstItem[]>(() => {
    const regions = this.regionTexts();
    const products = this.productTexts();
    return this.regions().map((region) => ({
      label: regions?.[region.region] ?? '',
      children: region.products.map((item) => ({
        label: products?.[item.product] ?? '',
        value: item.value,
      })),
    }));
  });
  protected readonly valueFormat = computed(() =>
    chartMoneyFormat(this.txLocaleService.locale().intl, this.currency()),
  );
}
