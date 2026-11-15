import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { UsersApiService } from '../api/users-api.service';
import { UsersHttpApiService } from '../api/users-http-api.service';
import { UsersMockApiService } from '../api/users-mock-api.service';

export function provideUsersApi(mode: ApiMode): Provider {
  return {
    provide: UsersApiService,
    useExisting: mode === 'http' ? UsersHttpApiService : UsersMockApiService,
  };
}
