import { PipelineOwner, PipelineReport } from './pipeline-report.dto';

export interface PipelineOwnerReport {
  ownerId: string | null;
  report: PipelineReport;
}

export interface PipelineReportFixtures {
  owners: PipelineOwner[];
  reports: PipelineOwnerReport[];
}
