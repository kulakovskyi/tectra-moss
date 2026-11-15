import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import {
  UserRoleChange,
  UsersInvite,
  UsersQuery,
  UsersSummary,
  WorkspaceUser,
} from '../dto/workspace-user.dto';

export abstract class UsersApiService {
  abstract listUsers(query: UsersQuery): Observable<ListPage<WorkspaceUser>>;
  abstract getUsersSummary(): Observable<UsersSummary>;
  abstract inviteUsers(invite: UsersInvite): Observable<WorkspaceUser[]>;
  abstract resendInvite(id: string): Observable<WorkspaceUser>;
  abstract cancelInvite(id: string): Observable<void>;
  abstract changeUserRole(id: string, change: UserRoleChange): Observable<WorkspaceUser>;
  abstract deactivateUser(id: string): Observable<WorkspaceUser>;
  abstract reactivateUser(id: string): Observable<WorkspaceUser>;
}
