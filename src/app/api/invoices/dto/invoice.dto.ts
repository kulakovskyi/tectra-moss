import { ListQuery } from '@moss-api/shared/http';
import { InvoiceEventKind } from './invoice-event-kind.enum';
import { InvoiceKind } from './invoice-kind.enum';
import { InvoiceStatus } from './invoice-status.enum';

export interface InvoiceParty {
  id: string;
  name: string;
  contact: string;
  email: string;
  address: string;
  city: string;
  country: string;
}

export interface InvoiceLine {
  id: string;
  productId: string | null;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceEvent {
  id: string;
  kind: InvoiceEventKind;
  actor: string;
  at: string;
}

export interface Invoice {
  id: string;
  number: string;
  kind: InvoiceKind;
  status: InvoiceStatus;
  seller: InvoiceParty;
  customer: InvoiceParty;
  lines: InvoiceLine[];
  currency: string;
  taxRate: number;
  amount: number;
  issueDate: string;
  dueDate: string;
  paymentTerms: number;
  notes: string;
  paymentLink: string;
  history: InvoiceEvent[];
}

export interface InvoiceLineDraft {
  productId: string | null;
  description: string;
  quantity: number;
  unitPrice: number;
}

export interface InvoiceDraft {
  kind: InvoiceKind;
  customerId: string;
  lines: InvoiceLineDraft[];
  taxRate: number;
  issueDate: string;
  paymentTerms: number;
  notes: string;
}

export interface InvoicesQuery extends ListQuery {
  status: InvoiceStatus | null;
  kind: InvoiceKind | null;
}

export interface InvoicesSummary {
  counts: Record<InvoiceStatus, number>;
  total: number;
  currency: string;
  outstanding: number;
  overdue: number;
  paid: number;
}
