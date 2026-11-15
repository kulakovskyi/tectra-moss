export function chartMonthLabels(months: readonly string[], intl: string): string[] {
  const format = new Intl.DateTimeFormat(intl, { month: 'short', timeZone: 'UTC' });
  return months.map((month) => format.format(new Date(month)));
}
