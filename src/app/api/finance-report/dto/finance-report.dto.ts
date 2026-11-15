import { FinanceCashStep } from './finance-cash-step.enum';
import { FinanceRegionKey } from './finance-region-key.enum';
import { FinanceReportPeriod } from './finance-report-period.enum';
import { FinanceSpendGroup } from './finance-spend-group.enum';
import { FinanceSpendItem } from './finance-spend-item.enum';
import { FinanceTeamKey } from './finance-team-key.enum';

export interface FinanceWeek {
  week: string;
  open: number;
  high: number;
  low: number;
  close: number;
  deals: number;
}

export interface FinanceCashFlowStep {
  step: FinanceCashStep;
  value: number | null;
  total: boolean;
}

export interface FinanceSpendLine {
  group: FinanceSpendGroup;
  item: FinanceSpendItem;
  amount: number;
}

export interface FinanceSeller {
  id: string;
  name: string;
  revenue: number;
  target: number;
  deals: number;
}

export interface FinanceTeam {
  id: string;
  team: FinanceTeamKey;
  sellers: FinanceSeller[];
}

export interface FinanceRegion {
  id: string;
  region: FinanceRegionKey;
  teams: FinanceTeam[];
}

export interface FinanceReport {
  period: FinanceReportPeriod;
  currency: string;
  weeks: FinanceWeek[];
  cashFlow: FinanceCashFlowStep[];
  spend: FinanceSpendLine[];
  regions: FinanceRegion[];
}
