import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { InvoicesApiService } from './invoices-api.service';
import {
  Invoice,
  InvoiceDraft,
  InvoiceParty,
  InvoicesQuery,
  InvoicesSummary,
} from '../dto/invoice.dto';

@Injectable({ providedIn: 'root' })
export class InvoicesHttpApiService extends InvoicesApiService {
  private httpClient = inject(HttpClient);
  private route = 'invoices';

  listInvoices(query: InvoicesQuery): Observable<ListPage<Invoice>> {
    return this.httpClient
      .get<ListPage<Invoice>>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  getInvoicesSummary(): Observable<InvoicesSummary> {
    return this.httpClient.get<InvoicesSummary>(`${this.route}/summary`).pipe(retryHttpReads());
  }

  listInvoiceCustomers(): Observable<InvoiceParty[]> {
    return this.httpClient.get<InvoiceParty[]>(`${this.route}/customers`).pipe(retryHttpReads());
  }

  getInvoice(id: string): Observable<Invoice> {
    return this.httpClient.get<Invoice>(`${this.route}/${id}`).pipe(retryHttpReads());
  }

  createInvoice(draft: InvoiceDraft): Observable<Invoice> {
    return this.httpClient.post<Invoice>(this.route, draft);
  }

  markInvoiceSent(id: string): Observable<Invoice> {
    return this.httpClient.post<Invoice>(`${this.route}/${id}/send`, {});
  }

  markInvoicePaid(id: string): Observable<Invoice> {
    return this.httpClient.post<Invoice>(`${this.route}/${id}/pay`, {});
  }

  duplicateInvoice(id: string): Observable<Invoice> {
    return this.httpClient.post<Invoice>(`${this.route}/${id}/duplicate`, {});
  }
}
