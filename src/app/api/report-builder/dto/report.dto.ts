import { ReportBreakdown } from './report-breakdown.enum';
import { ReportGranularity } from './report-granularity.enum';
import { ReportMetric } from './report-metric.enum';

export interface ReportQuery {
  metric: ReportMetric;
  breakdown: ReportBreakdown;
  scope: string | null;
  from: string;
  to: string;
}

export interface ReportSegment {
  key: string;
  name: string | null;
  values: number[];
}

export interface ReportResult {
  metric: ReportMetric;
  breakdown: ReportBreakdown;
  currency: string;
  granularity: ReportGranularity;
  periods: string[];
  segments: ReportSegment[];
}
