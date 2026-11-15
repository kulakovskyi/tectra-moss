import { ReportQuery, ReportResult } from '@moss-api/report-builder';

export interface ReportLoad {
  query: ReportQuery;
  result: ReportResult;
}
