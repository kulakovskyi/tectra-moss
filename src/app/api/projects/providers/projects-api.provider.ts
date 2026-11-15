import { Provider } from '@angular/core';
import { ApiMode } from '@moss-api/shared/http';
import { ProjectsApiService } from '../api/projects-api.service';
import { ProjectsHttpApiService } from '../api/projects-http-api.service';
import { ProjectsMockApiService } from '../api/projects-mock-api.service';

export function provideProjectsApi(mode: ApiMode): Provider {
  return {
    provide: ProjectsApiService,
    useExisting: mode === 'http' ? ProjectsHttpApiService : ProjectsMockApiService,
  };
}
