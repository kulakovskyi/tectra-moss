import { provideTranslocoScope } from '@jsverse/transloco';
import { CALENDAR_SCOPE } from '../data/calendar-scope.data';

export function provideCalendarPageScope() {
  return provideTranslocoScope(CALENDAR_SCOPE);
}
