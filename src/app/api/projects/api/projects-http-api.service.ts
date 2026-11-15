import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { buildHttpParams, retryHttpReads } from '@tectra-ng/utils/http';
import { Observable } from 'rxjs';
import { ProjectsApiService } from './projects-api.service';
import { ProjectsBoard, ProjectsQuery } from '../dto/projects.dto';

@Injectable({ providedIn: 'root' })
export class ProjectsHttpApiService extends ProjectsApiService {
  private httpClient = inject(HttpClient);
  private route = 'projects';

  getProjectsBoard(query: ProjectsQuery): Observable<ProjectsBoard> {
    return this.httpClient
      .get<ProjectsBoard>(this.route, { params: buildHttpParams(query) })
      .pipe(retryHttpReads());
  }
}
