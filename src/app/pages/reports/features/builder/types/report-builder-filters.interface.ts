import { ReportQuery } from '@moss-api/report-builder';
import { ReportChartType } from './report-chart-type.enum';

export interface ReportBuilderFilters extends ReportQuery {
  chart: ReportChartType;
}
