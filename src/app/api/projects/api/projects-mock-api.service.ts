import { Injectable, inject } from '@angular/core';
import { Observable, defer, map, shareReplay, switchMap } from 'rxjs';
import { MockBackendService } from '@moss-api/shared/http';
import { ProjectsApiService } from './projects-api.service';
import { ProjectsBoard, ProjectsQuery } from '../dto/projects.dto';

@Injectable({ providedIn: 'root' })
export class ProjectsMockApiService extends ProjectsApiService {
  private mockBackendService = inject(MockBackendService);
  private readonly fixtures = defer(() => import('../data/projects-fixtures.data')).pipe(
    map((data) => data.createProjectsFixtures()),
    shareReplay(1),
  );

  getProjectsBoard(query: ProjectsQuery): Observable<ProjectsBoard> {
    return this.fixtures.pipe(
      switchMap((board) =>
        this.mockBackendService.respond(() => ({
          ...board,
          projects: this.mockBackendService
            .visibleRows(board.projects)
            .filter((project) => !query.health || project.health === query.health),
        })),
      ),
    );
  }
}
