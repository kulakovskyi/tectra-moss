import { ListPage } from '@moss-api/shared/http';
import { UsersQuery, WorkspaceUser } from '@moss-api/users';

export interface UsersLoad {
  query: UsersQuery;
  page: ListPage<WorkspaceUser>;
}
