import { MockAuthUser } from '../dto/auth.dto';
import { MossRole } from '../dto/moss-role.enum';

export const MOCK_AUTH_USERS_STORAGE_KEY = 'moss.mock.auth-users';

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
      demo: true,
    },
  ];
}
