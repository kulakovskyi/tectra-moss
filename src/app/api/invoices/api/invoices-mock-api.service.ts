import { Injectable, inject, signal } from '@angular/core';
import { MS_IN_DAY } from '@tectra-ng/utils/date';
import { Observable } from 'rxjs';
import {
  ListPage,
  MockBackendService,
  mockListPage,
  notFoundError,
  validationError,
} from '@moss-api/shared/http';
import { SessionTokenService } from '@moss-api/shared/session';
import { InvoicesApiService } from './invoices-api.service';
import {
  Invoice,
  InvoiceDraft,
  InvoiceEvent,
  InvoiceParty,
  InvoicesQuery,
  InvoicesSummary,
} from '../dto/invoice.dto';
import { InvoiceEventKind } from '../dto/invoice-event-kind.enum';
import { InvoiceKind } from '../dto/invoice-kind.enum';
import { InvoiceStatus } from '../dto/invoice-status.enum';
import {
  INVOICE_CUSTOMERS,
  INVOICE_DEFAULT_ACTOR,
  INVOICE_NUMBER_PREFIX,
  INVOICE_PAYMENT_LINK_ROOT,
  INVOICE_SELLER,
  INVOICE_TEAM,
  INVOICES_CURRENCY,
  createInvoicesFixtures,
  invoiceAmount,
  invoiceNumber,
} from '../data/invoices-fixtures.data';

@Injectable({ providedIn: 'root' })
export class InvoicesMockApiService extends InvoicesApiService {
  private mockBackendService = inject(MockBackendService);
  private sessionTokenService = inject(SessionTokenService);
  private readonly invoices = signal<Invoice[]>(createInvoicesFixtures());

  listInvoices(query: InvoicesQuery): Observable<ListPage<Invoice>> {
    return this.mockBackendService.respond(() => {
      const search = query.search.trim().toLowerCase();
      return mockListPage(
        this.mockBackendService.visibleRows(this.invoices()),
        { ...query, search: '' },
        {
          searchIn: ['number'],
          filter: (invoice) =>
            (!query.status || invoice.status === query.status) &&
            (!query.kind || invoice.kind === query.kind) &&
            (!search ||
              `${invoice.number} ${invoice.customer.name}`.toLowerCase().includes(search)),
          sortValue: (invoice, field) =>
            field === 'customer' ? invoice.customer.name : invoice[field as keyof Invoice],
        },
      );
    });
  }

  getInvoicesSummary(): Observable<InvoicesSummary> {
    return this.mockBackendService.respond(() => {
      const rows = this.mockBackendService.visibleRows(this.invoices());
      const invoices = rows.filter((invoice) => invoice.kind === InvoiceKind.Invoice);
      const sum = (statuses: InvoiceStatus[]) =>
        invoices
          .filter((invoice) => statuses.includes(invoice.status))
          .reduce((total, invoice) => total + invoice.amount, 0);
      const counts = Object.fromEntries(
        Object.values(InvoiceStatus).map((status) => [
          status,
          rows.filter((invoice) => invoice.status === status).length,
        ]),
      ) as Record<InvoiceStatus, number>;
      return {
        counts,
        total: rows.length,
        currency: INVOICES_CURRENCY,
        outstanding: sum([InvoiceStatus.Sent, InvoiceStatus.Overdue]),
        overdue: sum([InvoiceStatus.Overdue]),
        paid: sum([InvoiceStatus.Paid]),
      };
    });
  }

  listInvoiceCustomers(): Observable<InvoiceParty[]> {
    return this.mockBackendService.respond(() => [
      ...this.mockBackendService.visibleRows(INVOICE_CUSTOMERS),
    ]);
  }

  getInvoice(id: string): Observable<Invoice> {
    return this.mockBackendService.respond(() => this.findInvoice(id));
  }

  createInvoice(draft: InvoiceDraft): Observable<Invoice> {
    return this.mockBackendService.respond(() => {
      const customer = INVOICE_CUSTOMERS.find((item) => item.id === draft.customerId);
      if (!customer) {
        throw validationError({ customerId: 'unknown' });
      }
      const lines = draft.lines.filter((line) => line.description.trim() && line.quantity > 0);
      if (!lines.length) {
        throw validationError({ lines: 'required' });
      }
      const number = this.nextNumber(draft.kind);
      const issued = Date.parse(draft.issueDate);
      const invoiceLines = lines.map((line) => ({
        ...line,
        description: line.description.trim(),
        id: this.mockBackendService.nextId('line'),
      }));
      const invoice: Invoice = {
        id: this.mockBackendService.nextId('invoice'),
        number,
        kind: draft.kind,
        status: InvoiceStatus.Draft,
        seller: INVOICE_SELLER,
        customer,
        lines: invoiceLines,
        currency: INVOICES_CURRENCY,
        taxRate: draft.taxRate,
        amount: invoiceAmount(invoiceLines, draft.taxRate),
        issueDate: new Date(issued).toISOString(),
        dueDate: new Date(issued + draft.paymentTerms * MS_IN_DAY).toISOString(),
        paymentTerms: draft.paymentTerms,
        notes: draft.notes.trim(),
        paymentLink: `${INVOICE_PAYMENT_LINK_ROOT}${number}`,
        history: [this.event(InvoiceEventKind.Created)],
      };
      this.invoices.update((invoices) => [invoice, ...invoices]);
      return invoice;
    });
  }

  markInvoiceSent(id: string): Observable<Invoice> {
    return this.mockBackendService.respond(() => {
      const current = this.findInvoice(id);
      if (current.status !== InvoiceStatus.Draft) {
        throw validationError({ status: 'invalid' });
      }
      const overdue = Date.parse(current.dueDate) < Date.now();
      return this.saveInvoice({
        ...current,
        status:
          overdue && current.kind === InvoiceKind.Invoice
            ? InvoiceStatus.Overdue
            : InvoiceStatus.Sent,
        history: [this.event(InvoiceEventKind.Sent), ...current.history],
      });
    });
  }

  markInvoicePaid(id: string): Observable<Invoice> {
    return this.mockBackendService.respond(() => {
      const current = this.findInvoice(id);
      if (
        current.kind !== InvoiceKind.Invoice ||
        ![InvoiceStatus.Sent, InvoiceStatus.Overdue].includes(current.status)
      ) {
        throw validationError({ status: 'invalid' });
      }
      return this.saveInvoice({
        ...current,
        status: InvoiceStatus.Paid,
        history: [this.event(InvoiceEventKind.Paid), ...current.history],
      });
    });
  }

  duplicateInvoice(id: string): Observable<Invoice> {
    return this.mockBackendService.respond(() => {
      const current = this.findInvoice(id);
      const number = this.nextNumber(current.kind);
      const issued = Date.now();
      const copy: Invoice = {
        ...current,
        id: this.mockBackendService.nextId('invoice'),
        number,
        status: InvoiceStatus.Draft,
        lines: current.lines.map((line) => ({
          ...line,
          id: this.mockBackendService.nextId('line'),
        })),
        issueDate: new Date(issued).toISOString(),
        dueDate: new Date(issued + current.paymentTerms * MS_IN_DAY).toISOString(),
        paymentLink: `${INVOICE_PAYMENT_LINK_ROOT}${number}`,
        history: [this.event(InvoiceEventKind.Duplicated)],
      };
      this.invoices.update((invoices) => [copy, ...invoices]);
      return copy;
    });
  }

  private saveInvoice(invoice: Invoice): Invoice {
    this.invoices.update((invoices) =>
      invoices.map((item) => (item.id === invoice.id ? invoice : item)),
    );
    return invoice;
  }

  private nextNumber(kind: InvoiceKind): string {
    const prefix = INVOICE_NUMBER_PREFIX[kind];
    const last = Math.max(
      0,
      ...this.invoices()
        .filter((invoice) => invoice.kind === kind)
        .map((invoice) => Number(invoice.number.slice(prefix.length))),
    );
    return invoiceNumber(kind, last + 1);
  }

  private event(kind: InvoiceEventKind): InvoiceEvent {
    const userId = this.sessionTokenService.value()?.replace('mock.', '') ?? '';
    return {
      id: this.mockBackendService.nextId('event'),
      kind,
      actor: INVOICE_TEAM[userId] ?? INVOICE_DEFAULT_ACTOR,
      at: this.mockBackendService.now(),
    };
  }

  private findInvoice(id: string): Invoice {
    const invoice = this.invoices().find((item) => item.id === id);
    if (!invoice) {
      throw notFoundError();
    }
    return invoice;
  }
}
