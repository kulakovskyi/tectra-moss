import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  inject,
  input,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxPieChart, TxPieData } from '@tectra-ng/charts/pie';
import { TxLocaleService } from '@tectra-ng/core/i18n';
import { TxCard } from '@tectra-ng/ui/card';
import { PipelineSourceRevenue } from '@moss-api/pipeline-report';
import { chartMoneyFormat } from '@moss-pages/shared/charts';
import { PIPELINE_CHART_HEIGHT } from '../../data/pipeline-report.data';
import { PIPELINE_REPORT_SCOPE } from '../../data/pipeline-report-scope.data';

@Component({
  selector: 'moss-pipeline-sources',
  imports: [TranslocoDirective, TxPieChart, TxCard],
  templateUrl: './pipeline-sources.component.html',
  styleUrl: './pipeline-sources.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PipelineSourcesComponent {
  private txLocaleService = inject(TxLocaleService);

  private sourceTexts = translateObjectSignal('sources.names', {}, PIPELINE_REPORT_SCOPE);

  readonly sources = input.required<PipelineSourceRevenue[]>();
  readonly currency = input.required<string>();
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly height = PIPELINE_CHART_HEIGHT;
  protected readonly pieData = computed<TxPieData>(() => {
    const texts = this.sourceTexts();
    return {
      series: this.sources().map((item) => item.revenue),
      labels: this.sources().map((item) => texts?.[item.source] ?? ''),
    };
  });
  protected readonly moneyFormat = computed(() =>
    chartMoneyFormat(this.txLocaleService.locale().intl, this.currency()),
  );
}
