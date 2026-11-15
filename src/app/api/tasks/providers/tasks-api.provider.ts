import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { TasksApiService } from '../api/tasks-api.service';
import { TasksHttpApiService } from '../api/tasks-http-api.service';
import { TasksMockApiService } from '../api/tasks-mock-api.service';

export function provideTasksApi(mode: ApiMode): Provider {
  return {
    provide: TasksApiService,
    useExisting: mode === 'http' ? TasksHttpApiService : TasksMockApiService,
  };
}
