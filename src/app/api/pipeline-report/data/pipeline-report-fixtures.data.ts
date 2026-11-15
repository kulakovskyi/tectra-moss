import { PipelineDealSize } from '../dto/pipeline-deal-size.enum';
import { PipelineFlowNode } from '../dto/pipeline-flow-node.enum';
import { PipelineLeadSource } from '../dto/pipeline-lead-source.enum';
import { PipelineProduct } from '../dto/pipeline-product.enum';
import { PipelineRegion } from '../dto/pipeline-region.enum';
import { PipelineFlow, PipelineOwner, PipelineReport } from '../dto/pipeline-report.dto';
import { PipelineReportFixtures } from '../dto/pipeline-report-fixtures.dto';
import { PipelineStage } from '../dto/pipeline-stage.enum';

const OWNERS: PipelineOwner[] = [
  { id: 'user-1', name: 'Olivia Hart' },
  { id: 'user-2', name: 'Daniel Reyes' },
  { id: 'user-3', name: 'Priya Nair' },
  { id: 'user-4', name: 'Tom Becker' },
];

const SOURCES = Object.values(PipelineLeadSource);

const SOURCE_NODES: Record<PipelineLeadSource, PipelineFlowNode> = {
  [PipelineLeadSource.Website]: PipelineFlowNode.Website,
  [PipelineLeadSource.Referral]: PipelineFlowNode.Referral,
  [PipelineLeadSource.Events]: PipelineFlowNode.Events,
  [PipelineLeadSource.Outbound]: PipelineFlowNode.Outbound,
  [PipelineLeadSource.Partners]: PipelineFlowNode.Partners,
};

const MIDDLE_STAGES = [
  PipelineFlowNode.Discovery,
  PipelineFlowNode.Proposal,
  PipelineFlowNode.Negotiation,
];

const SOURCE_STAGES: Record<PipelineLeadSource, number[]> = {
  [PipelineLeadSource.Website]: [52, 40, 28],
  [PipelineLeadSource.Referral]: [14, 22, 28],
  [PipelineLeadSource.Events]: [22, 16, 10],
  [PipelineLeadSource.Outbound]: [50, 26, 14],
  [PipelineLeadSource.Partners]: [10, 12, 16],
};

const STAGE_OUTCOMES: Record<string, [number, number]> = {
  [PipelineFlowNode.Discovery]: [0, 0.62],
  [PipelineFlowNode.Proposal]: [0.29, 0.4],
  [PipelineFlowNode.Negotiation]: [0.54, 0.23],
};

const WON_REVENUE: Record<PipelineLeadSource, number> = {
  [PipelineLeadSource.Website]: 412000,
  [PipelineLeadSource.Referral]: 538000,
  [PipelineLeadSource.Events]: 196000,
  [PipelineLeadSource.Outbound]: 284000,
  [PipelineLeadSource.Partners]: 322000,
};

const DEAL_SIZE_SHARES: Record<PipelineDealSize, number> = {
  [PipelineDealSize.Small]: 0.4,
  [PipelineDealSize.Medium]: 0.33,
  [PipelineDealSize.Large]: 0.2,
  [PipelineDealSize.Enterprise]: 0.07,
};

const REGION_PRODUCTS: Record<PipelineRegion, Record<PipelineProduct, number>> = {
  [PipelineRegion.NorthAmerica]: {
    [PipelineProduct.Starter]: 120000,
    [PipelineProduct.Growth]: 340000,
    [PipelineProduct.Enterprise]: 520000,
    [PipelineProduct.Services]: 90000,
  },
  [PipelineRegion.Europe]: {
    [PipelineProduct.Starter]: 95000,
    [PipelineProduct.Growth]: 260000,
    [PipelineProduct.Enterprise]: 380000,
    [PipelineProduct.Services]: 70000,
  },
  [PipelineRegion.AsiaPacific]: {
    [PipelineProduct.Starter]: 60000,
    [PipelineProduct.Growth]: 150000,
    [PipelineProduct.Enterprise]: 210000,
    [PipelineProduct.Services]: 40000,
  },
  [PipelineRegion.LatinAmerica]: {
    [PipelineProduct.Starter]: 35000,
    [PipelineProduct.Growth]: 80000,
    [PipelineProduct.Enterprise]: 60000,
    [PipelineProduct.Services]: 20000,
  },
};

const OWNER_WEIGHTS: Record<string, Record<PipelineLeadSource, number>> = {
  'user-1': { website: 0.3, referral: 0.22, events: 0.35, outbound: 0.25, partners: 0.2 },
  'user-2': { website: 0.22, referral: 0.4, events: 0.2, outbound: 0.25, partners: 0.38 },
  'user-3': { website: 0.28, referral: 0.18, events: 0.25, outbound: 0.3, partners: 0.22 },
  'user-4': { website: 0.2, referral: 0.2, events: 0.2, outbound: 0.2, partners: 0.2 },
};

const ALL_WEIGHTS: Record<PipelineLeadSource, number> = {
  website: 1,
  referral: 1,
  events: 1,
  outbound: 1,
  partners: 1,
};

function sum(values: readonly number[]): number {
  return values.reduce((total, value) => total + value, 0);
}

function createReport(weights: Record<PipelineLeadSource, number>): PipelineReport {
  const sourceFlows: PipelineFlow[] = SOURCES.flatMap((source) =>
    MIDDLE_STAGES.map((stage, index) => ({
      from: SOURCE_NODES[source],
      to: stage,
      deals: Math.round(SOURCE_STAGES[source][index] * weights[source]),
    })),
  );
  const stageTotals = MIDDLE_STAGES.map((stage) =>
    sum(sourceFlows.filter((flow) => flow.to === stage).map((flow) => flow.deals)),
  );
  const outcomeFlows: PipelineFlow[] = MIDDLE_STAGES.flatMap((stage, index) => {
    const total = stageTotals[index];
    const [wonShare, lostShare] = STAGE_OUTCOMES[stage];
    const won = Math.round(total * wonShare);
    const lost = Math.round(total * lostShare);
    return [
      { from: stage, to: PipelineFlowNode.Won, deals: won },
      { from: stage, to: PipelineFlowNode.Lost, deals: lost },
      { from: stage, to: PipelineFlowNode.Open, deals: total - won - lost },
    ].filter((flow) => flow.deals > 0);
  });
  const outcome = (node: PipelineFlowNode) =>
    sum(outcomeFlows.filter((flow) => flow.to === node).map((flow) => flow.deals));
  const qualified = sum(stageTotals);
  const open = outcome(PipelineFlowNode.Open);
  const sizes = Object.values(PipelineDealSize);
  const sizeDeals = sizes.map((size) => Math.round(open * DEAL_SIZE_SHARES[size]));
  sizeDeals[0] += open - sum(sizeDeals);
  const share = sum(SOURCES.map((source) => weights[source])) / SOURCES.length;
  return {
    currency: 'USD',
    stages: [
      { stage: PipelineStage.Lead, deals: Math.round(qualified * 1.78) },
      { stage: PipelineStage.Qualified, deals: qualified },
      { stage: PipelineStage.Proposal, deals: stageTotals[1] + stageTotals[2] },
      { stage: PipelineStage.Negotiation, deals: stageTotals[2] },
      { stage: PipelineStage.Won, deals: outcome(PipelineFlowNode.Won) },
    ],
    flows: [...sourceFlows.filter((flow) => flow.deals > 0), ...outcomeFlows],
    dealSizes: sizes.map((size, index) => ({ size, deals: sizeDeals[index] })),
    regions: Object.values(PipelineRegion).map((region) => ({
      region,
      products: Object.values(PipelineProduct).map((product) => ({
        product,
        value: Math.round((REGION_PRODUCTS[region][product] * share) / 1000) * 1000,
      })),
    })),
    wonBySource: SOURCES.map((source) => ({
      source,
      revenue: Math.round((WON_REVENUE[source] * weights[source]) / 1000) * 1000,
    })),
  };
}

export function createPipelineReportFixtures(): PipelineReportFixtures {
  return {
    owners: OWNERS,
    reports: [
      { ownerId: null, report: createReport(ALL_WEIGHTS) },
      ...OWNERS.map((owner) => ({
        ownerId: owner.id,
        report: createReport(OWNER_WEIGHTS[owner.id]),
      })),
    ],
  };
}
