export interface InvoicePdfRow {
  description: string;
  quantity: number | null;
  unitPrice: number | null;
  amount: number;
}
