import { TxCurrencyDisplay } from '@tectra-ng/utils/currency';
import {
  MS_IN_DAY,
  MS_IN_HOUR,
  MS_IN_MINUTE,
  MS_IN_SECOND,
  TX_DATE_FORMATS,
  TX_DATE_STYLES,
} from '@tectra-ng/utils/date';
import { GalleryCompany } from '../types/gallery-company.interface';
import { GalleryDateSample } from '../types/gallery-date-sample.interface';
import { GalleryInvoice } from '../types/gallery-invoice.interface';
import { GalleryNumberSample } from '../types/gallery-number-sample.interface';
import { GalleryUtilitiesFamily } from '../types/gallery-utilities-family.interface';
import { GalleryUtilitiesFilters } from '../types/gallery-utilities-filters.interface';

export const UTILITIES_FAMILIES: GalleryUtilitiesFamily[] = [
  { key: 'dom', anchor: 'dom' },
  { key: 'format', anchor: 'format' },
  { key: 'time', anchor: 'time' },
  { key: 'forms', anchor: 'forms' },
];

export const UTILITIES_API_KEY = 'moss_live_7Q2M9X4KD81B';
export const UTILITIES_INVOICE_LINK = 'https://example.com/invoices/INV-2026-0142';
export const UTILITIES_COMPACT_ROWS = ['inbox', 'deals', 'invoices', 'tasks'];
export const UTILITIES_EVENT_PAGE = 8;
export const UTILITIES_EVENT_TOTAL = 40;
export const UTILITIES_LOAD_DELAY_MS = 600;
export const UTILITIES_WIDE_QUERY = '(min-width: 1280px)';
export const UTILITIES_DARK_QUERY = '(prefers-color-scheme: dark)';

export const UTILITIES_SAMPLE_DATE = '2026-11-16T14:35:00Z';
export const UTILITIES_DATE_SAMPLES: GalleryDateSample[] = [
  { key: 'dateTime', format: TX_DATE_FORMATS.dateTime },
  { key: 'date', format: TX_DATE_FORMATS.date },
  { key: 'timeShort', format: TX_DATE_FORMATS.timeShort },
  { key: 'isoDay', format: TX_DATE_FORMATS.isoDay },
  { key: 'longDate', format: TX_DATE_STYLES.longDate },
  { key: 'mediumDateTime', format: TX_DATE_STYLES.dateTime },
];
export const UTILITIES_RELATIVE_OFFSETS = [
  -45 * MS_IN_SECOND,
  -20 * MS_IN_MINUTE,
  -3 * MS_IN_HOUR,
  -MS_IN_DAY,
  -9 * MS_IN_DAY,
  2 * MS_IN_DAY,
  40 * MS_IN_DAY,
];
export const UTILITIES_NUMBER_SAMPLES: GalleryNumberSample[] = [
  { key: 'plain', options: {} },
  { key: 'decimals', options: { minimumFractionDigits: 2, maximumFractionDigits: 2 } },
  { key: 'compact', options: { notation: 'compact' } },
  { key: 'currency', options: { style: 'currency', currency: 'EUR' } },
  { key: 'unit', options: { style: 'unit', unit: 'kilometer' } },
];
export const UTILITIES_PERCENT = { style: 'percent', maximumFractionDigits: 1 } as const;
export const UTILITIES_FILE_SIZES = [0, 512, 48_000, 2_400_000, 1_250_000_000];
export const UTILITIES_CURRENCIES = ['USD', 'EUR', 'UAH', 'GBP', 'JPY'];
export const UTILITIES_CURRENCY_DISPLAYS: TxCurrencyDisplay[] = [
  'narrowSymbol',
  'symbol',
  'code',
  'name',
];
export const UTILITIES_TRUNCATE_LIMIT = 24;
export const UTILITIES_DEFAULT_LINK = 'acme-corp.example.com';
export const UTILITIES_PEOPLE = [
  'Olivia Hart',
  'Daniel Reyes',
  'Priya Nair',
  'Tom Becker',
  'Mia Collins',
];
export const UTILITIES_COMPANIES: GalleryCompany[] = [
  { name: 'Acme Corp', region: 'europe' },
  { name: 'Northwind', region: 'americas' },
  { name: 'Globex', region: 'americas' },
  { name: 'Initech', region: 'europe' },
  { name: 'Umbrella Health', region: 'asia' },
  { name: 'Stark Logistics', region: 'americas' },
  { name: 'Wayne Retail', region: 'asia' },
  { name: 'Hooli', region: 'europe' },
];
export const UTILITIES_REGIONS = ['all', 'europe', 'americas', 'asia'];
export const UTILITIES_HTTP_STATUSES = [200, 201, 304, 404, 422, 429, 500, 0];
export const UTILITIES_HTTP_QUERY = {
  page: 2,
  limit: 10,
  sortField: 'createdAt',
  sortOrder: 'desc',
  search: 'acme',
  status: ['active', 'lead'],
  owner: null,
};

export const UTILITIES_OFFER_SECONDS = 30;
export const UTILITIES_ENDING_SOON_SECONDS = 10;
export const UTILITIES_DEBOUNCE_MS = 500;
export const UTILITIES_POLL_DELAY = { startMs: 500, factor: 1.3, maxMs: 1500 };
export const UTILITIES_POLL_STEP = 18;
export const UTILITIES_STREAM_CHUNK_MS = 60;

export const UTILITIES_STATUSES = ['all', 'open', 'paid', 'overdue'];
export const UTILITIES_FILTERS_KEY = 'moss.gallery.utilities.filters';
export const UTILITIES_INITIAL_FILTERS: GalleryUtilitiesFilters = { status: 'all', search: '' };
export const UTILITIES_TAKEN_DOMAINS = ['acme.com', 'northwind.com'];
export const UTILITIES_INVOICES: GalleryInvoice[] = [
  { id: 'INV-0142', company: 'Acme Corp', amount: 12_400 },
  { id: 'INV-0143', company: 'Northwind', amount: 3_180 },
  { id: 'INV-0144', company: 'Globex', amount: 8_750 },
  { id: 'INV-0145', company: 'Initech', amount: 1_920 },
  { id: 'INV-0146', company: 'Hooli', amount: 6_300 },
];
export const UTILITIES_CURRENCY = 'USD';
