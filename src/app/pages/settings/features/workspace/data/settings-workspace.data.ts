import { WorkspaceDateFormat } from '@moss-api/settings';

export const BYTES_IN_KILOBYTE = 1024;

export const WORKSPACE_LOGO_MAX_BYTES = 512 * BYTES_IN_KILOBYTE;

export const WORKSPACE_LOGO_ACCEPT = 'image/png, image/jpeg, image/svg+xml, image/webp';

export const WORKSPACE_LOGO_SIZE = 64;

export const WORKSPACE_LETTERHEAD_LOGO_SIZE = 44;

export const WORKSPACE_NAME_MAX_LENGTH = 60;

export const WORKSPACE_LEGAL_NAME_MAX_LENGTH = 120;

export const WORKSPACE_SAMPLE_AMOUNT = 149;

export const WORKSPACE_TIME_ZONES: readonly string[] = [
  'Pacific/Honolulu',
  'America/Los_Angeles',
  'America/Denver',
  'America/Chicago',
  'America/New_York',
  'America/Toronto',
  'America/Sao_Paulo',
  'Atlantic/Reykjavik',
  'Europe/London',
  'Europe/Lisbon',
  'Europe/Berlin',
  'Europe/Paris',
  'Europe/Warsaw',
  'Europe/Kyiv',
  'Europe/Istanbul',
  'Asia/Dubai',
  'Asia/Kolkata',
  'Asia/Singapore',
  'Asia/Tokyo',
  'Australia/Sydney',
  'Pacific/Auckland',
];

export const WORKSPACE_CURRENCIES: readonly string[] = [
  'USD',
  'EUR',
  'GBP',
  'UAH',
  'PLN',
  'CAD',
  'AUD',
  'JPY',
];

export const WORKSPACE_DATE_FORMATS: Readonly<Record<WorkspaceDateFormat, string>> = {
  [WorkspaceDateFormat.DayFirst]: 'dayFirst',
  [WorkspaceDateFormat.MonthFirst]: 'monthFirst',
  [WorkspaceDateFormat.Iso]: 'iso',
};
