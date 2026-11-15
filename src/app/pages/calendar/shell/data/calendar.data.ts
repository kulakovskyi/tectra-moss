import { MeetingType } from '@moss-api/calendar';
import { TxIconName } from '@tectra-ng/icons';
import { TxMonthCalendarTone } from '@tectra-ng/ui/month-calendar';
import { CalendarFilters } from '../types/calendar-filters.interface';

export const CALENDAR_INITIAL_FILTERS: CalendarFilters = {
  month: null,
  day: null,
  type: null,
};

export const CALENDAR_ALL_TYPES = 'all';

export const MEETING_TYPES: readonly MeetingType[] = Object.values(MeetingType);

export const MEETING_TYPE_ICONS: Record<MeetingType, TxIconName> = {
  [MeetingType.Call]: 'phone',
  [MeetingType.Video]: 'video',
  [MeetingType.InPerson]: 'map-marker',
  [MeetingType.Demo]: 'desktop',
};

export const MEETING_TYPE_TONES: Record<MeetingType, TxMonthCalendarTone> = {
  [MeetingType.Call]: 'info',
  [MeetingType.Video]: 'primary',
  [MeetingType.InPerson]: 'success',
  [MeetingType.Demo]: 'warn',
};

export const CALENDAR_MONTH_EDGE_DAYS = 7;

export const CALENDAR_MONTH_FORMAT: Intl.DateTimeFormatOptions = {
  month: 'long',
  year: 'numeric',
};

export const CALENDAR_DAY_FORMAT: Intl.DateTimeFormatOptions = {
  weekday: 'long',
  day: 'numeric',
  month: 'long',
};

export const CALENDAR_DATE_FORMAT: Intl.DateTimeFormatOptions = {
  weekday: 'short',
  day: 'numeric',
  month: 'short',
};

export const CALENDAR_TIME_FORMAT: Intl.DateTimeFormatOptions = {
  hour: 'numeric',
  minute: '2-digit',
};

export const CALENDAR_WEEKEND_DAYS: readonly number[] = [0, 6];

export const MEETING_TITLE_MAX_LENGTH = 120;

export const MEETING_NOTES_MAX_LENGTH = 500;

export const CALENDAR_SKELETON_SLOTS = 12;

export const CALENDAR_MONTH_NAME_FORMAT: Intl.DateTimeFormatOptions = { month: 'long' };
