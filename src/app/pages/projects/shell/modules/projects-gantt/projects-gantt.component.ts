import { TxSelectButton } from '@tectra-ng/ui/select-button';
import { ChangeDetectionStrategy, Component, computed, input, output } from '@angular/core';
import { TranslocoDirective, translateObjectSignal } from '@jsverse/transloco';
import {
  TxGanttChart,
  TxGanttLayout,
  TxGanttTask,
  TxGanttTaskEvent,
  TxGanttZoom,
} from '@tectra-ng/charts/gantt';
import { TxCard } from '@tectra-ng/ui/card';
import { TxTabItem } from '@tectra-ng/ui/tabs';
import { Project } from '@moss-api/projects';
import {
  PROJECTS_GANTT_MAX_HEIGHT,
  PROJECTS_LAYOUT_ICONS,
  PROJECTS_LAYOUTS,
} from '../../data/projects.data';
import { PROJECTS_SCOPE } from '../../data/projects-scope.data';

@Component({
  selector: 'moss-projects-gantt',
  imports: [TxSelectButton, TranslocoDirective, TxCard, TxGanttChart],
  templateUrl: './projects-gantt.component.html',
  styleUrl: './projects-gantt.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProjectsGanttComponent {
  private kindLabels = translateObjectSignal('kinds', {}, PROJECTS_SCOPE);
  private layoutLabels = translateObjectSignal('gantt.layouts', {}, PROJECTS_SCOPE);

  readonly projects = input.required<Project[]>();
  readonly today = input.required<string>();
  readonly layout = input.required<TxGanttLayout>();
  readonly zoom = input.required<TxGanttZoom>();
  readonly loading = input(false);
  readonly layoutChange = output<TxGanttLayout>();
  readonly zoomChange = output<TxGanttZoom>();
  readonly taskSelect = output<string>();

  protected readonly maxHeight = PROJECTS_GANTT_MAX_HEIGHT;
  protected readonly tasks = computed<TxGanttTask[]>(() =>
    this.projects().flatMap((project) =>
      project.tasks.map((task) => ({
        id: task.id,
        label: this.kindLabels()?.[task.kind] ?? '',
        group: project.customer,
        start: task.start,
        end: task.end,
        progress: task.progress,
        milestone: task.milestone,
        dependsOn: task.dependsOn,
      })),
    ),
  );
  protected readonly layoutTabs = computed<TxTabItem[]>(() =>
    PROJECTS_LAYOUTS.map((layout) => ({
      value: layout,
      label: this.layoutLabels()?.[layout] ?? '',
      icon: PROJECTS_LAYOUT_ICONS[layout],
    })),
  );

  changeLayout(value: unknown): void {
    const layout = PROJECTS_LAYOUTS.find((item) => item === value);
    if (layout) {
      this.layoutChange.emit(layout);
    }
  }

  selectTask(event: TxGanttTaskEvent): void {
    this.taskSelect.emit(event.task.id);
  }
}
