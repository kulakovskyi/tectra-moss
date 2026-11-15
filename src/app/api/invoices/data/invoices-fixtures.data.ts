import { MS_IN_DAY, MS_IN_HOUR } from '@tectra-ng/utils/date';
import { Invoice, InvoiceEvent, InvoiceLine, InvoiceParty } from '../dto/invoice.dto';
import { InvoiceEventKind } from '../dto/invoice-event-kind.enum';
import { InvoiceKind } from '../dto/invoice-kind.enum';
import { InvoiceStatus } from '../dto/invoice-status.enum';

export const INVOICES_CURRENCY = 'USD';

export const INVOICES_FIXTURE_COUNT = 38;

export const INVOICE_PAYMENT_LINK_ROOT = 'https://pay.example.com/moss/';

export const INVOICE_NUMBER_PREFIX: Record<InvoiceKind, string> = {
  [InvoiceKind.Invoice]: 'INV-2026-',
  [InvoiceKind.Quote]: 'Q-2026-',
};

export const INVOICE_NUMBER_DIGITS = 4;

export const INVOICE_FIRST_NUMBER: Record<InvoiceKind, number> = {
  [InvoiceKind.Invoice]: 1040,
  [InvoiceKind.Quote]: 310,
};

export const INVOICE_TEAM: Readonly<Record<string, string>> = {
  'user-1': 'Olivia Hart',
  'user-2': 'Daniel Reyes',
  'user-3': 'Priya Nair',
  'user-4': 'Tom Becker',
};

export const INVOICE_DEFAULT_ACTOR = 'Olivia Hart';

export const INVOICE_SELLER: InvoiceParty = {
  id: 'seller',
  name: 'Moss Demo Ltd',
  contact: 'Billing team',
  email: 'billing@moss.example.com',
  address: '1 Harbour Square',
  city: 'Dublin',
  country: 'IE',
};

export const INVOICE_CUSTOMERS: readonly InvoiceParty[] = [
  {
    id: 'acme',
    name: 'Acme Corp',
    contact: 'Hannah Moore',
    email: 'hannah.moore@acme.example.com',
    address: '120 Market Street',
    city: 'San Francisco',
    country: 'US',
  },
  {
    id: 'northwind',
    name: 'Northwind',
    contact: 'Lucas Grant',
    email: 'lucas.grant@northwind.example.com',
    address: '48 Harbour Road',
    city: 'Bristol',
    country: 'GB',
  },
  {
    id: 'globex',
    name: 'Globex',
    contact: 'Mei Tanaka',
    email: 'mei.tanaka@globex.example.com',
    address: '9 Rue de Lyon',
    city: 'Paris',
    country: 'FR',
  },
  {
    id: 'initech',
    name: 'Initech',
    contact: 'Peter Lowe',
    email: 'peter.lowe@initech.example.com',
    address: '4120 Riverside Drive',
    city: 'Austin',
    country: 'US',
  },
  {
    id: 'fernway',
    name: 'Fernway Studio',
    contact: 'Anna Kovalenko',
    email: 'anna@fernway.example.com',
    address: '17 Khreshchatyk Street',
    city: 'Kyiv',
    country: 'UA',
  },
  {
    id: 'bluebird',
    name: 'Bluebird Foods',
    contact: 'Omar Haddad',
    email: 'omar.haddad@bluebird.example.com',
    address: '230 King Street',
    city: 'Toronto',
    country: 'CA',
  },
  {
    id: 'orchard-lane',
    name: 'Orchard Lane Clinic',
    contact: 'Sara Lind',
    email: 'sara.lind@orchardlane.example.com',
    address: 'Storgatan 12',
    city: 'Stockholm',
    country: 'SE',
  },
  {
    id: 'polar-freight',
    name: 'Polar Freight',
    contact: 'Jonas Berg',
    email: 'jonas.berg@polarfreight.example.com',
    address: 'Karl Johans gate 5',
    city: 'Oslo',
    country: 'NO',
  },
];

export const INVOICE_TAX_RATES: Readonly<Record<string, number>> = {
  US: 0.08,
  CA: 0.13,
};

export const INVOICE_DEFAULT_TAX_RATE = 0.2;

export const INVOICE_DEFAULT_NOTES = 'Thank you for your business. Please quote the number above.';

const LINE_CATALOG: readonly (Omit<InvoiceLine, 'id' | 'quantity'> & { seats: boolean })[] = [
  {
    productId: 'pipeline-pro',
    description: 'Pipeline Pro, Growth plan',
    unitPrice: 59,
    seats: true,
  },
  {
    productId: 'onboarding-package',
    description: 'Onboarding package, remote',
    unitPrice: 1500,
    seats: false,
  },
  {
    productId: 'forecast-studio',
    description: 'Forecast Studio, Team plan',
    unitPrice: 49,
    seats: true,
  },
  {
    productId: 'desk-phone-t4',
    description: 'Desk phone T4, graphite',
    unitPrice: 189,
    seats: true,
  },
  {
    productId: 'data-migration',
    description: 'Data migration, up to 50,000 records',
    unitPrice: 2400,
    seats: false,
  },
  { productId: 'inbox-sync', description: 'Inbox Sync, Plus plan', unitPrice: 24, seats: true },
  {
    productId: 'admin-training',
    description: 'Admin training, half day',
    unitPrice: 600,
    seats: false,
  },
  { productId: 'headset-h2', description: 'Headset H2, wireless', unitPrice: 129, seats: true },
  {
    productId: 'pipeline-pro',
    description: 'Pipeline Pro, Scale plan',
    unitPrice: 119,
    seats: true,
  },
  { productId: 'extra-storage', description: 'Extra storage, 100 GB', unitPrice: 10, seats: false },
  { productId: 'extra-seat', description: 'Extra seat', unitPrice: 15, seats: true },
];

const SEAT_COUNTS = [5, 12, 25, 8, 40, 3];

const PAYMENT_TERMS = [30, 14, 30, 45];

const TEAM_NAMES = Object.values(INVOICE_TEAM);

export function invoiceTaxRate(customer: InvoiceParty): number {
  return INVOICE_TAX_RATES[customer.country] ?? INVOICE_DEFAULT_TAX_RATE;
}

export function invoiceAmount(lines: readonly InvoiceLine[], taxRate: number): number {
  const subtotal = lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0);
  return Math.round(subtotal * (1 + taxRate) * 100) / 100;
}

export function invoiceNumber(kind: InvoiceKind, sequence: number): string {
  return `${INVOICE_NUMBER_PREFIX[kind]}${String(sequence).padStart(INVOICE_NUMBER_DIGITS, '0')}`;
}

export function createInvoicesFixtures(now = Date.now()): Invoice[] {
  const sequence: Record<InvoiceKind, number> = { ...INVOICE_FIRST_NUMBER };
  return Array.from({ length: INVOICES_FIXTURE_COUNT }, (_, index) => {
    const position = INVOICES_FIXTURE_COUNT - 1 - index;
    const customer = INVOICE_CUSTOMERS[position % INVOICE_CUSTOMERS.length];
    const kind = position % 4 === 3 ? InvoiceKind.Quote : InvoiceKind.Invoice;
    const issued = now - (2 + position * 4) * MS_IN_DAY;
    const paymentTerms = PAYMENT_TERMS[position % PAYMENT_TERMS.length];
    const due = issued + paymentTerms * MS_IN_DAY;
    const lines = createLines(position);
    const taxRate = invoiceTaxRate(customer);
    const status = fixtureStatus(position, kind, due, now);
    sequence[kind] += 1;
    const number = invoiceNumber(kind, sequence[kind]);
    return {
      id: `invoice-${position + 1}`,
      number,
      kind,
      status,
      seller: INVOICE_SELLER,
      customer,
      lines,
      currency: INVOICES_CURRENCY,
      taxRate,
      amount: invoiceAmount(lines, taxRate),
      issueDate: new Date(issued).toISOString(),
      dueDate: new Date(due).toISOString(),
      paymentTerms,
      notes: INVOICE_DEFAULT_NOTES,
      paymentLink: `${INVOICE_PAYMENT_LINK_ROOT}${number}`,
      history: createHistory(position, status, customer, issued, due),
    };
  }).reverse();
}

function createLines(position: number): InvoiceLine[] {
  return Array.from({ length: 1 + (position % 4) }, (_, offset) => {
    const item = LINE_CATALOG[(position * 3 + offset * 5) % LINE_CATALOG.length];
    return {
      id: `line-${position + 1}-${offset + 1}`,
      productId: item.productId,
      description: item.description,
      unitPrice: item.unitPrice,
      quantity: item.seats ? SEAT_COUNTS[(position + offset) % SEAT_COUNTS.length] : 1,
    };
  });
}

function fixtureStatus(
  position: number,
  kind: InvoiceKind,
  due: number,
  now: number,
): InvoiceStatus {
  if (position < 3) {
    return InvoiceStatus.Draft;
  }
  if (kind === InvoiceKind.Quote || due >= now) {
    return InvoiceStatus.Sent;
  }
  return position % 5 === 0 || position === 4 ? InvoiceStatus.Overdue : InvoiceStatus.Paid;
}

function createHistory(
  position: number,
  status: InvoiceStatus,
  customer: InvoiceParty,
  issued: number,
  due: number,
): InvoiceEvent[] {
  const actor = TEAM_NAMES[position % TEAM_NAMES.length];
  const event = (kind: InvoiceEventKind, at: number, by = actor): InvoiceEvent => ({
    id: `event-${position + 1}-${kind}`,
    kind,
    actor: by,
    at: new Date(at).toISOString(),
  });
  const history = [event(InvoiceEventKind.Created, issued - MS_IN_DAY)];
  if (status !== InvoiceStatus.Draft) {
    history.push(event(InvoiceEventKind.Sent, issued + 2 * MS_IN_HOUR));
    if (position % 2 === 0) {
      history.push(event(InvoiceEventKind.Viewed, issued + 2 * MS_IN_DAY, customer.contact));
    }
  }
  if (status === InvoiceStatus.Paid) {
    history.push(event(InvoiceEventKind.Paid, due - 3 * MS_IN_DAY, customer.contact));
  }
  return history.reverse();
}
