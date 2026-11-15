import { TxIconName } from '@tectra-ng/icons';
import { DashboardKpiKey } from '@moss-api/dashboard';

export interface DashboardKpiView {
  key: DashboardKpiKey;
  icon: TxIconName;
  value: number;
  format: Intl.NumberFormatOptions;
  change: number;
  tone: 'success' | 'danger';
  trendIcon: TxIconName;
  trend: number[];
}
