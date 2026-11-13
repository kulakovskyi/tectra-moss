import { TxIconName } from '@tectra-ng/icons';

export interface LandingFeature {
  key: string;
  icon: TxIconName;
}

export interface LandingPlan {
  key: string;
  featured: boolean;
  perks: readonly string[];
}

export interface LandingStat {
  key: string;
  icon: TxIconName;
  value: number;
  format?: Intl.NumberFormatOptions;
}

export interface LandingShowcaseRow {
  kind: 'pipeline' | 'revenue' | 'tasks';
  points: readonly string[];
}

export interface LandingPipelineStage {
  key: string;
  deals: readonly LandingDeal[];
}

export interface LandingDeal {
  company: string;
  amount: number;
}

export interface LandingRevenueMonth {
  month: number;
  share: number;
}

export interface LandingTask {
  key: string;
  dueToday: boolean;
}
