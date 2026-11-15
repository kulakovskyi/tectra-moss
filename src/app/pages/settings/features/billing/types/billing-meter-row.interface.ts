import { TxProgressBarSeverity } from '@tectra-ng/ui/progress-bar';
import { BillingMeterKey } from './billing-meter-key.enum';

export interface BillingMeterRow {
  key: BillingMeterKey;
  used: number;
  limit: number;
  severity: TxProgressBarSeverity;
}
