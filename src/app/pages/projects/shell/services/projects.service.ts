import { Injectable, computed, inject, linkedSignal, signal } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { TxGanttLayout, TxGanttZoom } from '@tectra-ng/charts/gantt';
import { isSameValue, txFilterState } from '@tectra-ng/utils/filter-state';
import {
  ProjectHealth,
  ProjectsApiService,
  ProjectsBoard,
  ProjectsQuery,
} from '@moss-api/projects';
import { PROJECTS_INITIAL_FILTERS } from '../data/projects.data';
import { ProjectTaskView } from '../types/project-task-view.interface';

@Injectable()
export class ProjectsService {
  private projectsApiService = inject(ProjectsApiService);

  readonly filters = txFilterState({
    key: 'moss.projects.filters',
    initial: PROJECTS_INITIAL_FILTERS,
    url: true,
  });

  private readonly query = computed<ProjectsQuery>(
    () => ({ health: this.filters.value().health }),
    { equal: isSameValue },
  );

  readonly board = rxResource({
    params: () => this.query(),
    stream: ({ params }) => this.projectsApiService.getProjectsBoard(params),
  });

  private readonly lastBoard = linkedSignal<ProjectsBoard | undefined, ProjectsBoard | undefined>({
    source: () => (this.board.hasValue() ? this.board.value() : undefined),
    computation: (next, previous) => next ?? previous?.value,
  });

  private readonly selectedTaskId = signal<string | null>(null);

  readonly projectsBoard = computed(() => this.lastBoard());
  readonly isEmpty = computed(() => this.lastBoard()?.projects.length === 0);
  readonly selectedTask = computed<ProjectTaskView | null>(() => {
    const projects = this.lastBoard()?.projects ?? [];
    const id = this.selectedTaskId();
    const views = projects.flatMap((project) => project.tasks.map((task) => ({ project, task })));
    return (
      views.find((view) => view.task.id === id) ??
      views.find((view) => (view.task.progress ?? 0) > 0 && (view.task.progress ?? 0) < 100) ??
      views[0] ??
      null
    );
  });

  changeHealth(health: ProjectHealth | null): void {
    this.filters.patch({ health });
  }

  changeLayout(layout: TxGanttLayout): void {
    this.filters.patch({ layout });
  }

  changeZoom(zoom: TxGanttZoom): void {
    this.filters.patch({ zoom });
  }

  selectTask(id: string): void {
    this.selectedTaskId.set(id);
  }

  reloadProjects(): void {
    this.board.reload();
  }
}
