import { MS_IN_DAY, MS_IN_HOUR } from '@tectra-ng/utils/date';
import { MossRole } from '@moss-api/auth';
import { UserStatus } from '../dto/user-status.enum';
import { WorkspaceUser } from '../dto/workspace-user.dto';

export const MOCK_USERS_EMAIL_DOMAIN = 'example.com';

export const MOCK_USERS_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const MOCK_USERS_INVITE_LIMIT = 20;

const SEEDS: readonly [string, string, string, MossRole, UserStatus, number][] = [
  ['user-1', 'Olivia Hart', 'Head of Sales', MossRole.Admin, UserStatus.Active, 0.02],
  ['user-2', 'Daniel Reyes', 'Sales Manager', MossRole.Manager, UserStatus.Active, 0.2],
  ['user-3', 'Priya Nair', 'Account Executive', MossRole.Agent, UserStatus.Active, 1.1],
  ['user-4', 'Tom Becker', 'Finance Analyst', MossRole.Viewer, UserStatus.Active, 3],
  ['user-5', 'Mia Kowalski', 'Customer Success Lead', MossRole.Manager, UserStatus.Active, 0.1],
  ['user-6', 'Lucas Moreau', 'Account Executive', MossRole.Agent, UserStatus.Active, 0.4],
  ['user-7', 'Sofia Lindqvist', 'Operations Director', MossRole.Admin, UserStatus.Active, 2],
  ['user-8', 'Ethan Brooks', 'Sales Development Rep', MossRole.Agent, UserStatus.Active, 0.6],
  ['user-9', 'Hana Sato', 'Solutions Engineer', MossRole.Agent, UserStatus.Active, 5],
  ['user-10', 'Mateo Alvarez', 'Partnerships Manager', MossRole.Manager, UserStatus.Active, 1.4],
  ['user-11', 'Grace Okafor', 'Account Executive', MossRole.Agent, UserStatus.Active, 0.9],
  ['user-12', 'Noah Fischer', 'Marketing Analyst', MossRole.Viewer, UserStatus.Active, 8],
  ['user-13', 'Amara Singh', 'Support Specialist', MossRole.Agent, UserStatus.Active, 0.3],
  ['user-14', 'Leo Novak', 'Sales Development Rep', MossRole.Agent, UserStatus.Active, 2.5],
  ['user-15', 'Chloe Martin', 'Revenue Operations', MossRole.Manager, UserStatus.Active, 0.7],
  ['user-16', 'Ivan Petrenko', 'Account Executive', MossRole.Agent, UserStatus.Active, 4],
  ['user-17', 'Zara Ahmed', 'Legal Counsel', MossRole.Viewer, UserStatus.Active, 13],
  ['user-18', 'Oscar Nilsson', 'Customer Success Manager', MossRole.Agent, UserStatus.Active, 1.8],
  ['user-19', 'Elena Rossi', 'Account Executive', MossRole.Agent, UserStatus.Active, 6],
  ['user-20', 'Samuel Grant', 'IT Administrator', MossRole.Admin, UserStatus.Active, 9],
  ['user-21', 'Yuki Tanaka', 'Product Specialist', MossRole.Viewer, UserStatus.Active, 21],
  ['user-22', 'Nadia Haddad', 'Sales Manager', MossRole.Manager, UserStatus.Active, 0.5],
  ['user-23', 'Felix Wagner', 'Account Executive', MossRole.Agent, UserStatus.Active, 3.5],
  ['user-24', '', '', MossRole.Agent, UserStatus.Invited, 1],
  ['user-25', '', '', MossRole.Agent, UserStatus.Invited, 3],
  ['user-26', '', '', MossRole.Viewer, UserStatus.Invited, 6],
  ['user-27', '', '', MossRole.Manager, UserStatus.Invited, 11],
  ['user-28', 'Ruby Clarke', 'Account Executive', MossRole.Agent, UserStatus.Deactivated, 48],
  ['user-29', 'Marco Bianchi', 'Sales Development Rep', MossRole.Agent, UserStatus.Deactivated, 75],
  ['user-30', 'Ingrid Berg', 'Finance Analyst', MossRole.Viewer, UserStatus.Deactivated, 120],
];

const INVITED_EMAILS: Record<string, string> = {
  'user-24': 'jonas.weber@example.com',
  'user-25': 'aisha.bello@example.com',
  'user-26': 'kevin.duarte@example.com',
  'user-27': 'lena.horvath@example.com',
};

export function createUsersFixtures(now: number): WorkspaceUser[] {
  return SEEDS.map(([id, name, jobTitle, role, status, days], index) => {
    const at = (offsetDays: number) => new Date(now - offsetDays * MS_IN_DAY).toISOString();
    const joinedDays = 40 + index * 23;
    if (status === UserStatus.Invited) {
      return {
        id,
        name: null,
        email: INVITED_EMAILS[id] ?? `${id}@${MOCK_USERS_EMAIL_DOMAIN}`,
        jobTitle: null,
        role,
        status,
        avatar: null,
        invitedAt: at(days),
        joinedAt: null,
        lastActiveAt: null,
      };
    }
    return {
      id,
      name,
      email: `${name.toLowerCase().replace(/\s+/g, '.')}@${MOCK_USERS_EMAIL_DOMAIN}`,
      jobTitle,
      role,
      status,
      avatar: null,
      invitedAt: at(joinedDays + 2),
      joinedAt: at(joinedDays),
      lastActiveAt: new Date(now - days * MS_IN_DAY - (index % 5) * MS_IN_HOUR).toISOString(),
    };
  });
}
