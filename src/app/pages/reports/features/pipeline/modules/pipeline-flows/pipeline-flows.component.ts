import {
  ChangeDetectionStrategy,
  Component,
  booleanAttribute,
  computed,
  input,
} from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxSankeyChart, TxSankeyLink, TxSankeyNode } from '@tectra-ng/charts/sankey';
import { TxCard } from '@tectra-ng/ui/card';
import { PipelineFlow } from '@moss-api/pipeline-report';
import {
  PIPELINE_FLOWS_CHART_HEIGHT,
  PIPELINE_FLOW_NODES,
  PIPELINE_FLOW_NODE_COLORS,
} from '../../data/pipeline-report.data';
import { PIPELINE_REPORT_SCOPE } from '../../data/pipeline-report-scope.data';

@Component({
  selector: 'moss-pipeline-flows',
  imports: [TranslocoDirective, TxSankeyChart, TxCard],
  templateUrl: './pipeline-flows.component.html',
  styleUrl: './pipeline-flows.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PipelineFlowsComponent {
  private nodeTexts = translateObjectSignal('flows.nodes', {}, PIPELINE_REPORT_SCOPE);

  readonly flows = input.required<PipelineFlow[]>();
  readonly loading = input(false, { transform: booleanAttribute });

  protected readonly height = PIPELINE_FLOWS_CHART_HEIGHT;
  protected readonly nodes = computed<TxSankeyNode[]>(() => {
    const texts = this.nodeTexts();
    const used = new Set(this.flows().flatMap((flow) => [flow.from, flow.to]));
    return PIPELINE_FLOW_NODES.filter((node) => used.has(node)).map((node) => ({
      id: node,
      label: texts?.[node] ?? '',
      color: PIPELINE_FLOW_NODE_COLORS[node],
    }));
  });
  protected readonly links = computed<TxSankeyLink[]>(() =>
    this.flows().map((flow) => ({ source: flow.from, target: flow.to, value: flow.deals })),
  );
}
