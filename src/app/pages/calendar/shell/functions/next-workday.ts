import { addDays } from '@tectra-ng/utils/date';
import { CALENDAR_WEEKEND_DAYS } from '../data/calendar.data';

export function nextWorkday(day: Date): Date {
  let result = day;
  while (CALENDAR_WEEKEND_DAYS.includes(result.getDay())) {
    result = addDays(result, 1);
  }
  return result;
}
