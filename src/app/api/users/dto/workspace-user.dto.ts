import { MossRole } from '@moss-api/auth';
import { ListQuery } from '@moss-api/shared/http';
import { UserStatus } from './user-status.enum';

export interface WorkspaceUser {
  id: string;
  name: string | null;
  email: string;
  jobTitle: string | null;
  role: MossRole;
  status: UserStatus;
  avatar: string | null;
  invitedAt: string | null;
  joinedAt: string | null;
  lastActiveAt: string | null;
}

export interface UsersQuery extends ListQuery {
  role: MossRole[];
  status: UserStatus | null;
}

export interface UsersInvite {
  emails: string[];
  role: MossRole;
  message: string;
}

export interface UserRoleChange {
  role: MossRole;
}

export interface UsersSummary {
  active: number;
  invited: number;
  deactivated: number;
  admins: number;
}
