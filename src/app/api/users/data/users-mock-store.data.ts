import { WritableSignal, signal } from '@angular/core';
import { MossRole } from '@moss-api/auth';
import {
  ListPage,
  MockBackendService,
  mockListPage,
  notFoundError,
  validationError,
} from '@moss-api/shared/http';
import { UserStatus } from '../dto/user-status.enum';
import {
  UserRoleChange,
  UsersInvite,
  UsersQuery,
  UsersSummary,
  WorkspaceUser,
} from '../dto/workspace-user.dto';
import {
  MOCK_USERS_EMAIL_PATTERN,
  MOCK_USERS_INVITE_LIMIT,
  createUsersFixtures,
} from './users-fixtures.data';

export class UsersMockStore {
  private readonly mockBackendService: MockBackendService;
  private readonly token: () => string | null;
  private readonly users: WritableSignal<WorkspaceUser[]>;

  constructor(mockBackendService: MockBackendService, token: () => string | null) {
    this.mockBackendService = mockBackendService;
    this.token = token;
    this.users = signal(createUsersFixtures(Date.now()));
  }

  listUsers(query: UsersQuery): ListPage<WorkspaceUser> {
    return mockListPage(this.mockBackendService.visibleRows(this.users()), query, {
      searchIn: ['name', 'email', 'jobTitle'],
      filter: (user) =>
        (!query.role.length || query.role.includes(user.role)) &&
        (!query.status || user.status === query.status),
      sortValue: (user, field) =>
        field === 'name' ? (user.name ?? user.email) : user[field as keyof WorkspaceUser],
    });
  }

  getUsersSummary(): UsersSummary {
    const users = this.mockBackendService.visibleRows(this.users());
    const count = (status: UserStatus) => users.filter((user) => user.status === status).length;
    return {
      active: count(UserStatus.Active),
      invited: count(UserStatus.Invited),
      deactivated: count(UserStatus.Deactivated),
      admins: users.filter(
        (user) => user.role === MossRole.Admin && user.status === UserStatus.Active,
      ).length,
    };
  }

  inviteUsers(invite: UsersInvite): WorkspaceUser[] {
    const emails = [...new Set(invite.emails.map((email) => email.trim().toLowerCase()))].filter(
      Boolean,
    );
    if (!emails.length) {
      throw validationError({ emails: 'required' });
    }
    if (emails.length > MOCK_USERS_INVITE_LIMIT) {
      throw validationError({ emails: 'tooMany' });
    }
    if (emails.some((email) => !MOCK_USERS_EMAIL_PATTERN.test(email))) {
      throw validationError({ emails: 'invalid' });
    }
    if (emails.some((email) => this.users().some((user) => user.email === email))) {
      throw validationError({ emails: 'taken' });
    }
    const now = this.mockBackendService.now();
    const invited = emails.map((email): WorkspaceUser => ({
      id: this.mockBackendService.nextId('user'),
      name: null,
      email,
      jobTitle: null,
      role: invite.role,
      status: UserStatus.Invited,
      avatar: null,
      invitedAt: now,
      joinedAt: null,
      lastActiveAt: null,
    }));
    this.users.update((users) => [...invited, ...users]);
    return invited;
  }

  resendInvite(id: string): WorkspaceUser {
    const user = this.findUser(id);
    if (user.status !== UserStatus.Invited) {
      throw validationError({ status: 'notInvited' });
    }
    return this.updateUser(id, { invitedAt: this.mockBackendService.now() });
  }

  cancelInvite(id: string): void {
    const user = this.findUser(id);
    if (user.status !== UserStatus.Invited) {
      throw validationError({ status: 'notInvited' });
    }
    this.users.update((users) => users.filter((item) => item.id !== id));
  }

  changeUserRole(id: string, change: UserRoleChange): WorkspaceUser {
    const user = this.findUser(id);
    if (user.role === MossRole.Admin && change.role !== MossRole.Admin && this.isLastAdmin(user)) {
      throw validationError({ role: 'lastAdmin' });
    }
    return this.updateUser(id, { role: change.role });
  }

  deactivateUser(id: string): WorkspaceUser {
    const user = this.findUser(id);
    if (user.id === this.currentUserId()) {
      throw validationError({ id: 'self' });
    }
    if (user.role === MossRole.Admin && this.isLastAdmin(user)) {
      throw validationError({ role: 'lastAdmin' });
    }
    return this.updateUser(id, { status: UserStatus.Deactivated });
  }

  reactivateUser(id: string): WorkspaceUser {
    const user = this.findUser(id);
    if (user.status !== UserStatus.Deactivated) {
      throw validationError({ status: 'notDeactivated' });
    }
    return this.updateUser(id, { status: UserStatus.Active });
  }

  private isLastAdmin(user: WorkspaceUser): boolean {
    return !this.users().some(
      (item) =>
        item.id !== user.id && item.role === MossRole.Admin && item.status === UserStatus.Active,
    );
  }

  private currentUserId(): string | null {
    return this.token()?.replace(/^mock\./, '') ?? null;
  }

  private findUser(id: string): WorkspaceUser {
    const user = this.users().find((item) => item.id === id);
    if (!user) {
      throw notFoundError();
    }
    return user;
  }

  private updateUser(id: string, patch: Partial<WorkspaceUser>): WorkspaceUser {
    this.users.update((users) =>
      users.map((user) => (user.id === id ? { ...user, ...patch } : user)),
    );
    return this.findUser(id);
  }
}
