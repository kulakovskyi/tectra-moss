import { TxProgressBarSeverity } from '@tectra-ng/ui/progress-bar';
import { BILLING_DANGER_RATIO, BILLING_WARN_RATIO } from '../data/settings-billing.data';

export function meterSeverity(used: number, limit: number): TxProgressBarSeverity {
  const ratio = limit ? used / limit : 0;
  if (ratio >= BILLING_DANGER_RATIO) {
    return 'danger';
  }
  return ratio >= BILLING_WARN_RATIO ? 'warn' : 'primary';
}
