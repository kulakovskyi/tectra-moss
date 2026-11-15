import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import {
  Invoice,
  InvoiceDraft,
  InvoiceParty,
  InvoicesQuery,
  InvoicesSummary,
} from '../dto/invoice.dto';

export abstract class InvoicesApiService {
  abstract listInvoices(query: InvoicesQuery): Observable<ListPage<Invoice>>;
  abstract getInvoicesSummary(): Observable<InvoicesSummary>;
  abstract listInvoiceCustomers(): Observable<InvoiceParty[]>;
  abstract getInvoice(id: string): Observable<Invoice>;
  abstract createInvoice(draft: InvoiceDraft): Observable<Invoice>;
  abstract markInvoiceSent(id: string): Observable<Invoice>;
  abstract markInvoicePaid(id: string): Observable<Invoice>;
  abstract duplicateInvoice(id: string): Observable<Invoice>;
}
