export interface DealLineItemChange {
  id: string;
  field: 'quantity' | 'price';
  value: number;
}
