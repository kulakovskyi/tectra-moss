import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxFunnelChart, TxFunnelItem } from '@tectra-ng/charts/funnel';
import { TxCard } from '@tectra-ng/ui/card';
import { PipelineStageCount } from '@moss-api/pipeline-report';
import { PIPELINE_CHART_HEIGHT, PIPELINE_FUNNEL_TOKENS } from '../../data/pipeline-report.data';
import { PIPELINE_REPORT_SCOPE } from '../../data/pipeline-report-scope.data';

@Component({
  selector: 'moss-pipeline-funnel',
  imports: [TranslocoDirective, TxFunnelChart, TxCard],
  templateUrl: './pipeline-funnel.component.html',
  styleUrl: './pipeline-funnel.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PipelineFunnelComponent {
  private stageTexts = translateObjectSignal('funnel.stages', {}, PIPELINE_REPORT_SCOPE);

  readonly stages = input.required<PipelineStageCount[]>();
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly height = PIPELINE_CHART_HEIGHT;
  protected readonly tokens = PIPELINE_FUNNEL_TOKENS;
  protected readonly items = computed<TxFunnelItem[]>(() => {
    const texts = this.stageTexts();
    return this.stages().map((stage) => ({
      label: texts?.[stage.stage] ?? '',
      value: stage.deals,
    }));
  });
}
