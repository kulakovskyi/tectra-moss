import { TxChartValueFormatter } from '@tectra-ng/charts/core';

export function chartMoneyFormat(intl: string, currency: string): TxChartValueFormatter {
  const format = new Intl.NumberFormat(intl, {
    style: 'currency',
    currency,
    currencyDisplay: 'narrowSymbol',
    notation: 'compact',
    maximumFractionDigits: 1,
  });
  return (value) => format.format(value);
}
