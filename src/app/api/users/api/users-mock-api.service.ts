import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { ListPage, MockBackendService } from '@moss-api/shared/http';
import { SessionTokenService } from '@moss-api/shared/session';
import { UsersApiService } from './users-api.service';
import {
  UserRoleChange,
  UsersInvite,
  UsersQuery,
  UsersSummary,
  WorkspaceUser,
} from '../dto/workspace-user.dto';
import type { UsersMockStore } from '../data/users-mock-store.data';

@Injectable({ providedIn: 'root' })
export class UsersMockApiService extends UsersApiService {
  private mockBackendService = inject(MockBackendService);
  private sessionTokenService = inject(SessionTokenService);
  private readonly store = defer(() => import('../data/users-mock-store.data')).pipe(
    map(
      (data) =>
        new data.UsersMockStore(this.mockBackendService, () => this.sessionTokenService.value()),
    ),
    shareReplay(1),
  );

  listUsers(query: UsersQuery): Observable<ListPage<WorkspaceUser>> {
    return this.answer((store) => store.listUsers(query));
  }

  getUsersSummary(): Observable<UsersSummary> {
    return this.answer((store) => store.getUsersSummary());
  }

  inviteUsers(invite: UsersInvite): Observable<WorkspaceUser[]> {
    return this.answer((store) => store.inviteUsers(invite));
  }

  resendInvite(id: string): Observable<WorkspaceUser> {
    return this.answer((store) => store.resendInvite(id));
  }

  cancelInvite(id: string): Observable<void> {
    return this.answer((store) => store.cancelInvite(id));
  }

  changeUserRole(id: string, change: UserRoleChange): Observable<WorkspaceUser> {
    return this.answer((store) => store.changeUserRole(id, change));
  }

  deactivateUser(id: string): Observable<WorkspaceUser> {
    return this.answer((store) => store.deactivateUser(id));
  }

  reactivateUser(id: string): Observable<WorkspaceUser> {
    return this.answer((store) => store.reactivateUser(id));
  }

  private answer<T>(answer: (store: UsersMockStore) => T): Observable<T> {
    return this.store.pipe(
      switchMap((store) => this.mockBackendService.respond(() => answer(store))),
    );
  }
}
