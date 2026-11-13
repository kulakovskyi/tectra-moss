import { MossDateStyle } from '../types/moss-date-style.type';

export const MOSS_DATE_STYLES: Record<MossDateStyle, Intl.DateTimeFormatOptions> = {
  date: { dateStyle: 'medium' },
  dateTime: { dateStyle: 'medium', timeStyle: 'short' },
};
