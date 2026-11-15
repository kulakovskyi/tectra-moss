import { DealDraft } from '@moss-api/deals';
import { DealCreateValue } from '../types/deal-create-value.interface';

export function toDealDraft(value: DealCreateValue): DealDraft {
  const date = value.closeDate ?? new Date();
  const closeDate = [
    date.getFullYear(),
    String(date.getMonth() + 1).padStart(2, '0'),
    String(date.getDate()).padStart(2, '0'),
  ].join('-');
  return {
    name: value.name.trim(),
    companyId: value.companyId,
    ownerId: value.ownerId,
    stage: value.stage,
    amount: value.amount,
    closeDate,
  };
}
