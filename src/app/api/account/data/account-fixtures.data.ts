import { MS_IN_DAY, MS_IN_HOUR, MS_IN_MINUTE } from '@tectra-ng/utils/date';
import { AccountDeviceKind } from '../dto/account-device-kind.enum';
import { AccountSession } from '../dto/account-session.dto';

export { MOCK_TWO_FACTOR_STORAGE_KEY } from './account-storage.data';

export const MOCK_TWO_FACTOR_ISSUER = 'Moss';

export const MOCK_TWO_FACTOR_SECRET_LENGTH = 32;

export const MOCK_TWO_FACTOR_CODE_LENGTH = 6;

export const MOCK_BACKUP_CODES_TOTAL = 10;

export const MOCK_BACKUP_CODE_PART_LENGTH = 4;

export const MOCK_SEEDED_USED_BACKUP_CODES = 3;

export const MOCK_TWO_FACTOR_ENABLED_AT = '2026-06-12T10:15:00.000Z';

export const MOCK_BASE32_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567';

export const MOCK_BACKUP_CODE_ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';

export function createAccountSessions(now: number): AccountSession[] {
  return [
    {
      id: 'session-current',
      device: AccountDeviceKind.Laptop,
      deviceName: 'MacBook Pro',
      os: 'macOS 15',
      browser: 'Chrome 131',
      city: 'Kyiv',
      country: 'UA',
      ip: '93.175.201.14',
      signedInAt: new Date(now - 3 * MS_IN_DAY).toISOString(),
      lastActiveAt: new Date(now).toISOString(),
      current: true,
    },
    {
      id: 'session-phone',
      device: AccountDeviceKind.Phone,
      deviceName: 'iPhone 15',
      os: 'iOS 18',
      browser: 'Safari',
      city: 'Kyiv',
      country: 'UA',
      ip: '93.175.201.22',
      signedInAt: new Date(now - 20 * MS_IN_DAY).toISOString(),
      lastActiveAt: new Date(now - 2 * MS_IN_HOUR).toISOString(),
      current: false,
    },
    {
      id: 'session-tablet',
      device: AccountDeviceKind.Tablet,
      deviceName: 'iPad Air',
      os: 'iPadOS 18',
      browser: 'Safari',
      city: 'Lviv',
      country: 'UA',
      ip: '176.36.12.88',
      signedInAt: new Date(now - 34 * MS_IN_DAY).toISOString(),
      lastActiveAt: new Date(now - MS_IN_DAY - 40 * MS_IN_MINUTE).toISOString(),
      current: false,
    },
    {
      id: 'session-office',
      device: AccountDeviceKind.Desktop,
      deviceName: 'Office desktop',
      os: 'Windows 11',
      browser: 'Edge 131',
      city: 'Warsaw',
      country: 'PL',
      ip: '89.64.40.117',
      signedInAt: new Date(now - 41 * MS_IN_DAY).toISOString(),
      lastActiveAt: new Date(now - 4 * MS_IN_DAY).toISOString(),
      current: false,
    },
    {
      id: 'session-laptop',
      device: AccountDeviceKind.Laptop,
      deviceName: 'ThinkPad X1',
      os: 'Ubuntu 24.04',
      browser: 'Firefox 133',
      city: 'Berlin',
      country: 'DE',
      ip: '185.22.96.40',
      signedInAt: new Date(now - 63 * MS_IN_DAY).toISOString(),
      lastActiveAt: new Date(now - 12 * MS_IN_DAY).toISOString(),
      current: false,
    },
  ];
}
