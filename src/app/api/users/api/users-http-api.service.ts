import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ListPage } from '@moss-api/shared/http';
import { UsersApiService } from './users-api.service';
import {
  UserRoleChange,
  UsersInvite,
  UsersQuery,
  UsersSummary,
  WorkspaceUser,
} from '../dto/workspace-user.dto';

@Injectable({ providedIn: 'root' })
export class UsersHttpApiService extends UsersApiService {
  private httpClient = inject(HttpClient);
  private route = 'users';

  listUsers(query: UsersQuery): Observable<ListPage<WorkspaceUser>> {
    return this.httpClient
      .get<ListPage<WorkspaceUser>>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }

  getUsersSummary(): Observable<UsersSummary> {
    return this.httpClient.get<UsersSummary>(`${this.route}/summary`).pipe(retryHttpReads());
  }

  inviteUsers(invite: UsersInvite): Observable<WorkspaceUser[]> {
    return this.httpClient.post<WorkspaceUser[]>(`${this.route}/invites`, invite);
  }

  resendInvite(id: string): Observable<WorkspaceUser> {
    return this.httpClient.post<WorkspaceUser>(`${this.route}/${id}/invite`, {});
  }

  cancelInvite(id: string): Observable<void> {
    return this.httpClient.delete<void>(`${this.route}/${id}`);
  }

  changeUserRole(id: string, change: UserRoleChange): Observable<WorkspaceUser> {
    return this.httpClient.patch<WorkspaceUser>(`${this.route}/${id}/role`, change);
  }

  deactivateUser(id: string): Observable<WorkspaceUser> {
    return this.httpClient.post<WorkspaceUser>(`${this.route}/${id}/deactivate`, {});
  }

  reactivateUser(id: string): Observable<WorkspaceUser> {
    return this.httpClient.post<WorkspaceUser>(`${this.route}/${id}/reactivate`, {});
  }
}
