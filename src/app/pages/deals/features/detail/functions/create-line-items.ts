import { DealLineItem } from '@moss-api/deals';

export function createLineItems(names: string[], seed: number): DealLineItem[] {
  return names.map((name, index) => ({
    id: `line-${seed.toString(36)}-${index}`,
    name,
    quantity: 1,
    price: 0,
  }));
}
