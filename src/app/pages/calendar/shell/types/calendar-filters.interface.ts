import { MeetingType } from '@moss-api/calendar';

export interface CalendarFilters {
  month: string | null;
  day: string | null;
  type: MeetingType | null;
}
