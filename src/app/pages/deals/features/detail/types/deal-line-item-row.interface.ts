import { DealLineItem } from '@moss-api/deals';

export interface DealLineItemRow extends DealLineItem {
  total: number;
}
