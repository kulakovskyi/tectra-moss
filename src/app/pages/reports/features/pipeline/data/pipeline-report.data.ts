import { TxSegmentedBarTone } from '@tectra-ng/charts/segmented-bar';
import { TectraChartTokens, TectraDeepPartial } from '@tectra-ng/themes';
import { PipelineDealSize, PipelineFlowNode, PipelineReportQuery } from '@moss-api/pipeline-report';

export const PIPELINE_REPORT_INITIAL_FILTERS: PipelineReportQuery = {
  ownerId: null,
};

export const PIPELINE_FLOWS_CHART_HEIGHT = 420;

export const PIPELINE_CHART_HEIGHT = 300;

export const PIPELINE_FLOW_NODES: readonly PipelineFlowNode[] = Object.values(PipelineFlowNode);

export const PIPELINE_FLOW_NODE_COLORS: Partial<Record<PipelineFlowNode, string>> = {
  [PipelineFlowNode.Discovery]: 'var(--tx-chart-gauge-neutral-color)',
  [PipelineFlowNode.Proposal]: 'var(--tx-chart-gauge-neutral-color)',
  [PipelineFlowNode.Negotiation]: 'var(--tx-chart-gauge-neutral-color)',
  [PipelineFlowNode.Won]: 'var(--tx-chart-gauge-success-color)',
  [PipelineFlowNode.Lost]: 'var(--tx-chart-waterfall-down-color)',
  [PipelineFlowNode.Open]: 'var(--tx-chart-series-color6)',
};

export const PIPELINE_DEAL_SIZE_TONES: Record<PipelineDealSize, TxSegmentedBarTone> = {
  [PipelineDealSize.Small]: 'info',
  [PipelineDealSize.Medium]: 'primary',
  [PipelineDealSize.Large]: 'warn',
  [PipelineDealSize.Enterprise]: 'secondary',
};

export const PIPELINE_FUNNEL_TOKENS: TectraDeepPartial<TectraChartTokens> = {
  funnel: { labelWidth: '0.4' },
};
