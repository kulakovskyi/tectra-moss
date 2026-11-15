import { TxPillTone } from '@tectra-ng/ui/pill';
import { FINANCE_ATTAINMENT_CLOSE, FINANCE_ATTAINMENT_GOOD } from '../data/finance-report.data';

export function attainmentTone(attainment: number): TxPillTone {
  if (attainment >= FINANCE_ATTAINMENT_GOOD) {
    return 'success';
  }
  return attainment >= FINANCE_ATTAINMENT_CLOSE ? 'warn' : 'danger';
}
