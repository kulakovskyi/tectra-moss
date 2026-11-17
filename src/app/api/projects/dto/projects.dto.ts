import { ProjectHealth } from './project-health.enum';
import { ProjectTaskKind } from './project-task-kind.enum';

export interface ProjectTask {
  id: string;
  kind: ProjectTaskKind;
  ownerId: string;
  ownerName: string;
  start: string;
  end: string | null;
  progress: number | null;
  milestone: boolean;
  dependsOn?: string[];
}

export interface Project {
  id: string;
  customer: string;
  ownerId: string;
  ownerName: string;
  health: ProjectHealth;
  progress: number;
  goLive: string;
  tasks: ProjectTask[];
}

export interface ProjectsSummary {
  active: number;
  onTrack: number;
  atRisk: number;
  goLivesSoon: number;
}

export interface ProjectsBoard {
  today: string;
  summary: ProjectsSummary;
  projects: Project[];
}

export interface ProjectsQuery {
  health: ProjectHealth | null;
}
