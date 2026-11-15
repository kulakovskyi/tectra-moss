export function formatDate(iso: string, intl: string, options: Intl.DateTimeFormatOptions): string {
  return new Intl.DateTimeFormat(intl, options).format(new Date(iso));
}
