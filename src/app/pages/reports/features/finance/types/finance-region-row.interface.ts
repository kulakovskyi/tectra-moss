import { TxPillTone } from '@tectra-ng/ui/pill';
import { FinanceRowLevel } from './finance-row-level.enum';

export interface FinanceRegionRow {
  id: string;
  level: FinanceRowLevel;
  levelLabel: string;
  name: string;
  revenue: number;
  target: number;
  attainment: number;
  tone: TxPillTone;
  deals: number;
}
