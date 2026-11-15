import { TxIconName } from '@tectra-ng/icons';
import { TectraDeepPartial, TectraWizardTokens } from '@tectra-ng/themes';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { ProductsQuery } from '@moss-api/products';
import { QuoteStep } from '../types/quote-step.enum';

export const QUOTE_STEPS: readonly QuoteStep[] = [
  QuoteStep.Customer,
  QuoteStep.Items,
  QuoteStep.Terms,
  QuoteStep.Review,
];

export const QUOTE_STEP_ICONS: Record<QuoteStep, TxIconName> = {
  [QuoteStep.Customer]: 'building',
  [QuoteStep.Items]: 'box',
  [QuoteStep.Terms]: 'calendar',
  [QuoteStep.Review]: 'file-edit',
};

export const QUOTE_CURRENCY = 'USD';

export const QUOTE_PAYMENT_TERMS: readonly number[] = [14, 30, 45, 60];

export const QUOTE_DEFAULT_PAYMENT_TERMS = 30;

export const QUOTE_TAX_RATES: readonly number[] = [0, 0.08, 0.13, 0.2];

export const QUOTE_DEFAULT_TAX_RATE = 0.2;

export const QUOTE_NOTES_MAX_LENGTH = 400;

export const QUOTE_MAX_QUANTITY = 1000;

export const QUOTE_MAX_PRICE = 100000;

export const QUOTE_PREVIEW_LINES = 4;

export const QUOTE_PERCENT_FORMAT: Intl.NumberFormatOptions = {
  style: 'percent',
  maximumFractionDigits: 1,
};

export const QUOTE_PRODUCTS_QUERY: ProductsQuery = {
  page: 1,
  limit: 10,
  sortField: null,
  sortOrder: null,
  search: '',
  tags: [],
};

export const QUOTE_WIZARD_DT: TectraDeepPartial<TectraWizardTokens> = {
  layout: { minHeight: '36rem' },
};

export const QUOTE_REVIEW_COLUMNS: readonly TxTableColumn[] = [
  { field: 'description', cardTitle: true },
  { field: 'quantity', align: 'end', width: '3.5rem' },
  { field: 'total', align: 'end', width: '7.5rem' },
];
