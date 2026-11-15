import { DealLineItem } from '@moss-api/deals';
import { DealLineItemRow } from '../types/deal-line-item-row.interface';

export function toLineItemRows(items: DealLineItem[]): DealLineItemRow[] {
  return items.map((item) => ({ ...item, total: item.quantity * item.price }));
}
