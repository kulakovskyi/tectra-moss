import { TxGanttLayout, TxGanttZoom } from '@tectra-ng/charts/gantt';
import { ProjectHealth } from '@moss-api/projects';

export interface ProjectsFilters {
  health: ProjectHealth | null;
  layout: TxGanttLayout;
  zoom: TxGanttZoom;
}
