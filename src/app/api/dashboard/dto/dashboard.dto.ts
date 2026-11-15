import { ContactDealStage } from '@moss-api/contacts';
import { DashboardActivityKind } from './dashboard-activity-kind.enum';
import { DashboardKpiKey } from './dashboard-kpi-key.enum';

export interface DashboardKpi {
  key: DashboardKpiKey;
  value: number;
  change: number;
  trend: number[];
}

export interface DashboardRevenueMonth {
  month: string;
  revenue: number;
  target: number;
}

export interface DashboardStageCount {
  stage: ContactDealStage;
  thisQuarter: number;
  lastQuarter: number;
}

export interface DashboardSeller {
  id: string;
  name: string;
  revenue: number;
}

export interface DashboardQuota {
  achieved: number;
  target: number;
}

export interface DashboardActivity {
  id: string;
  kind: DashboardActivityKind;
  actor: string;
  subject: string;
  at: string;
}

export interface Dashboard {
  currency: string;
  kpis: DashboardKpi[];
  revenue: DashboardRevenueMonth[];
  stages: DashboardStageCount[];
  sellers: DashboardSeller[];
  quota: DashboardQuota;
  activity: DashboardActivity[];
}
