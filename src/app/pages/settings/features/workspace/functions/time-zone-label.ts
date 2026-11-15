export function timeZoneLabel(timeZone: string, intl: string, date: Date): string {
  const city = (timeZone.split('/').pop() ?? timeZone).replaceAll('_', ' ');
  const offset = new Intl.DateTimeFormat(intl, { timeZone, timeZoneName: 'shortOffset' })
    .formatToParts(date)
    .find((part) => part.type === 'timeZoneName')?.value;
  return offset ? `${city} (${offset})` : city;
}
