export function currencyLabel(currency: string, intl: string): string {
  const name = new Intl.DisplayNames(intl, { type: 'currency' }).of(currency);
  return name ? `${name} (${currency})` : currency;
}
