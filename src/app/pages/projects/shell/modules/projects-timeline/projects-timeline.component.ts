import { TxSelectButton } from '@tectra-ng/ui/select-button';
import { ChangeDetectionStrategy, Component, computed, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import { TxGanttLayout, TxGanttZoom } from '@tectra-ng/charts/gantt';
import { TxEmptyState } from '@tectra-ng/blocks/empty-state';
import { TxPageHeader } from '@tectra-ng/blocks/page-header';
import { TxButton } from '@tectra-ng/ui/button';
import { TxMessage, TxMessageActions } from '@tectra-ng/ui/message';
import { TxSkeleton } from '@tectra-ng/ui/skeleton';
import { TxTabItem } from '@tectra-ng/ui/tabs';
import { ProjectHealth } from '@moss-api/projects';
import { ErrorMessagePipe } from '@moss-pages/shared/errors';
import { PROJECTS_ALL_HEALTH } from '../../data/projects.data';
import { PROJECTS_SCOPE } from '../../data/projects-scope.data';
import { provideProjectsTimelineScope } from '../../providers/transloco.provider';
import { ProjectsService } from '../../services/projects.service';
import { ProjectsGanttComponent } from '../projects-gantt/projects-gantt.component';
import { ProjectsSkeletonComponent } from '../projects-skeleton/projects-skeleton.component';
import { ProjectsSummaryComponent } from '../projects-summary/projects-summary.component';
import { ProjectsTableComponent } from '../projects-table/projects-table.component';
import { ProjectsTaskComponent } from '../projects-task/projects-task.component';

@Component({
  selector: 'moss-projects-timeline',
  imports: [
    TxSelectButton,
    RouterLink,
    TranslocoDirective,
    TxEmptyState,
    TxPageHeader,
    TxButton,
    TxMessage,
    TxMessageActions,
    TxSkeleton,
    ErrorMessagePipe,
    ProjectsGanttComponent,
    ProjectsSkeletonComponent,
    ProjectsSummaryComponent,
    ProjectsTableComponent,
    ProjectsTaskComponent,
  ],
  providers: [provideProjectsTimelineScope(), ProjectsService],
  templateUrl: './projects-timeline.component.html',
  styleUrl: './projects-timeline.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsTimelineComponent {
  private projectsService = inject(ProjectsService);

  private healthLabels = translateObjectSignal('health', {}, PROJECTS_SCOPE);

  protected readonly board = this.projectsService.board;
  protected readonly projectsBoard = this.projectsService.projectsBoard;
  protected readonly isEmpty = this.projectsService.isEmpty;
  protected readonly selectedTask = this.projectsService.selectedTask;
  protected readonly filters = this.projectsService.filters;
  protected readonly healthTab = computed(() => this.filters.value().health ?? PROJECTS_ALL_HEALTH);
  protected readonly healthTabs = computed<TxTabItem[]>(() =>
    [PROJECTS_ALL_HEALTH, ...Object.values(ProjectHealth)].map((value) => ({
      value,
      label: this.healthLabels()?.[value] ?? '',
    })),
  );

  changeHealth(value: unknown): void {
    this.projectsService.changeHealth(
      Object.values(ProjectHealth).find((health) => health === value) ?? null,
    );
  }

  changeLayout(layout: TxGanttLayout): void {
    this.projectsService.changeLayout(layout);
  }

  changeZoom(zoom: TxGanttZoom): void {
    this.projectsService.changeZoom(zoom);
  }

  selectTask(id: string): void {
    this.projectsService.selectTask(id);
  }

  showAllProjects(): void {
    this.projectsService.changeHealth(null);
  }

  reloadProjects(): void {
    this.projectsService.reloadProjects();
  }
}
