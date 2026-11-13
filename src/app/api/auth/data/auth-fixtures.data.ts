import { MS_IN_MINUTE, MS_IN_SECOND } from '@tectra-ng/utils/date';
import { MockAuthUser } from '../dto/auth.dto';
import { MossRole } from '../dto/moss-role.enum';

export const MOCK_AUTH_USERS_STORAGE_KEY = 'moss.mock.auth-users';

export const MOCK_EMAIL_CODE_TTL_MS = 10 * MS_IN_MINUTE;

export const MOCK_EMAIL_RESEND_MS = 30 * MS_IN_SECOND;

export const MOCK_EMAIL_CODE_LENGTH = 6;

export const MOCK_PASSWORD_ATTEMPTS = 5;

export const MOCK_OTHER_SESSIONS = 2;

export const MOCK_PASSWORD_CHANGED_AT = '2026-09-02T09:30:00.000Z';

export const MOCK_EMAIL_VERIFIED_AT = '2026-03-14T08:00:00.000Z';

export function createAuthFixtures(): MockAuthUser[] {
  const company = 'Fernway Studio';
  const password = 'moss-demo-2026';
  return [
    {
      id: 'user-1',
      name: 'Olivia Hart',
      email: 'olivia.hart@example.com',
      company,
      role: MossRole.Admin,
      password,
      twoFactorCode: null,
      avatar: null,
      passwordChangedAt: MOCK_PASSWORD_CHANGED_AT,
      emailVerifiedAt: MOCK_EMAIL_VERIFIED_AT,
      demo: true,
    },
    {
      id: 'user-2',
      name: 'Daniel Reyes',
      email: 'daniel.reyes@example.com',
      company,
      role: MossRole.Manager,
      password,
      twoFactorCode: '246810',
      avatar: null,
      passwordChangedAt: MOCK_PASSWORD_CHANGED_AT,
      emailVerifiedAt: MOCK_EMAIL_VERIFIED_AT,
      demo: true,
    },
    {
      id: 'user-3',
      name: 'Priya Nair',
      email: 'priya.nair@example.com',
      company,
      role: MossRole.Agent,
      password,
      twoFactorCode: null,
      avatar: null,
      passwordChangedAt: MOCK_PASSWORD_CHANGED_AT,
      emailVerifiedAt: MOCK_EMAIL_VERIFIED_AT,
      demo: true,
    },
    {
      id: 'user-4',
      name: 'Tom Becker',
      email: 'tom.becker@example.com',
      company,
      role: MossRole.Viewer,
      password,
      twoFactorCode: null,
      avatar: null,
      passwordChangedAt: MOCK_PASSWORD_CHANGED_AT,
      emailVerifiedAt: MOCK_EMAIL_VERIFIED_AT,
      demo: true,
    },
  ];
}
