import { TxIconName } from '@tectra-ng/icons';
import { TxPillTone } from '@tectra-ng/ui/pill';
import { TxTableColumn } from '@tectra-ng/ui/table';
import { MossRole } from '@moss-api/auth';
import { UserStatus, UsersQuery } from '@moss-api/users';
import { UsersColumn } from '../types/users-column.enum';

export const USERS_PAGE_SIZE = 10;

export const USERS_PAGE_SIZES = [10, 20, 50];

export const USERS_INITIAL_FILTERS: UsersQuery = {
  page: 1,
  limit: USERS_PAGE_SIZE,
  sortField: 'name',
  sortOrder: 'asc',
  search: '',
  role: [],
  status: null,
};

export const USERS_COLUMNS: readonly TxTableColumn[] = [
  { field: UsersColumn.Name, cardTitle: true, width: '16rem', minWidth: '15rem' },
  { field: UsersColumn.Role, width: '9rem', minWidth: '8.5rem' },
  { field: UsersColumn.Status, width: '9rem', minWidth: '8.5rem' },
  { field: UsersColumn.LastActive, width: '11rem', minWidth: '9rem' },
  { field: UsersColumn.Joined, width: '10rem', minWidth: '8rem', hideInCard: true },
];

export const USERS_INLINE_ACTIONS = 2;

export const USERS_SKELETON_COLUMNS = 5;

export const USERS_ROLES: readonly MossRole[] = [
  MossRole.Admin,
  MossRole.Manager,
  MossRole.Agent,
  MossRole.Viewer,
];

export const USERS_STATUSES: readonly UserStatus[] = [
  UserStatus.Active,
  UserStatus.Invited,
  UserStatus.Deactivated,
];

export const USER_ROLE_TONES: Record<MossRole, TxPillTone> = {
  [MossRole.Admin]: 'primary',
  [MossRole.Manager]: 'help',
  [MossRole.Agent]: 'info',
  [MossRole.Viewer]: 'neutral',
};

export const USER_ROLE_ICONS: Record<MossRole, TxIconName> = {
  [MossRole.Admin]: 'crown',
  [MossRole.Manager]: 'briefcase',
  [MossRole.Agent]: 'user',
  [MossRole.Viewer]: 'eye',
};

export const USER_STATUS_TONES: Record<UserStatus, TxPillTone> = {
  [UserStatus.Active]: 'success',
  [UserStatus.Invited]: 'warn',
  [UserStatus.Deactivated]: 'neutral',
};

export const USER_STATUS_ICONS: Record<UserStatus, TxIconName> = {
  [UserStatus.Active]: 'check-circle',
  [UserStatus.Invited]: 'envelope',
  [UserStatus.Deactivated]: 'ban',
};

export const USERS_EMAIL_DOMAINS: readonly string[] = ['example.com'];

export const USERS_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const USERS_INVITE_LIMIT = 20;

export const USERS_INVITE_MESSAGE_MAX = 500;

export const USERS_INVITE_SEPARATOR = /[,;\s]+/;
