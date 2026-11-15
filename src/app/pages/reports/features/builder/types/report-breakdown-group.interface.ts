import { TxIconName } from '@tectra-ng/icons';
import { ReportBreakdown } from '@moss-api/report-builder';

export interface ReportBreakdownGroup {
  key: string;
  icon: TxIconName;
  breakdowns: ReportBreakdown[];
}
