import { UsersQuery } from '@moss-api/users';

export type UsersFiltersPatch = Partial<Pick<UsersQuery, 'search' | 'role' | 'status'>>;
