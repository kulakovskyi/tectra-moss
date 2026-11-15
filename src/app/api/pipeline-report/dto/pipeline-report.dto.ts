import { PipelineDealSize } from './pipeline-deal-size.enum';
import { PipelineFlowNode } from './pipeline-flow-node.enum';
import { PipelineLeadSource } from './pipeline-lead-source.enum';
import { PipelineProduct } from './pipeline-product.enum';
import { PipelineRegion } from './pipeline-region.enum';
import { PipelineStage } from './pipeline-stage.enum';

export interface PipelineReportQuery {
  ownerId: string | null;
}

export interface PipelineOwner {
  id: string;
  name: string;
}

export interface PipelineStageCount {
  stage: PipelineStage;
  deals: number;
}

export interface PipelineFlow {
  from: PipelineFlowNode;
  to: PipelineFlowNode;
  deals: number;
}

export interface PipelineDealSizeCount {
  size: PipelineDealSize;
  deals: number;
}

export interface PipelineProductValue {
  product: PipelineProduct;
  value: number;
}

export interface PipelineRegionValue {
  region: PipelineRegion;
  products: PipelineProductValue[];
}

export interface PipelineSourceRevenue {
  source: PipelineLeadSource;
  revenue: number;
}

export interface PipelineReport {
  currency: string;
  stages: PipelineStageCount[];
  flows: PipelineFlow[];
  dealSizes: PipelineDealSizeCount[];
  regions: PipelineRegionValue[];
  wonBySource: PipelineSourceRevenue[];
}
