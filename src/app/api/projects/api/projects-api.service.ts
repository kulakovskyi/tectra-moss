import { Observable } from 'rxjs';
import { ProjectsBoard, ProjectsQuery } from '../dto/projects.dto';

export abstract class ProjectsApiService {
  abstract getProjectsBoard(query: ProjectsQuery): Observable<ProjectsBoard>;
}
