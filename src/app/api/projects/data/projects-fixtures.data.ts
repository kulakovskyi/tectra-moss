import { MS_IN_DAY } from '@tectra-ng/utils/date';
import { CONTACTS_FIXTURE_NOW, CONTACT_OWNERS } from '@moss-api/contacts';
import { Project, ProjectTask, ProjectsBoard } from '../dto/projects.dto';
import { ProjectHealth } from '../dto/project-health.enum';
import { ProjectTaskKind } from '../dto/project-task-kind.enum';

const GO_LIVE_SOON_DAYS = 30;

const AT_RISK_PACE = 0.7;

const PROJECTS = [
  {
    id: 'acme',
    customer: 'Acme Corp',
    owner: 1,
    kickoff: -42,
    length: 48,
    health: ProjectHealth.OnTrack,
  },
  {
    id: 'lumen',
    customer: 'Lumen Health',
    owner: 2,
    kickoff: -49,
    length: 51,
    health: ProjectHealth.OnTrack,
  },
  {
    id: 'northwind',
    customer: 'Northwind',
    owner: 2,
    kickoff: -28,
    length: 52,
    health: ProjectHealth.AtRisk,
  },
  {
    id: 'globex',
    customer: 'Globex',
    owner: 0,
    kickoff: -14,
    length: 52,
    health: ProjectHealth.OnTrack,
  },
  {
    id: 'initech',
    customer: 'Initech',
    owner: 3,
    kickoff: -7,
    length: 54,
    health: ProjectHealth.AtRisk,
  },
  {
    id: 'bluepeak',
    customer: 'Bluepeak Logistics',
    owner: 1,
    kickoff: 4,
    length: 50,
    health: ProjectHealth.OnTrack,
  },
];

const TASKS = [
  { kind: ProjectTaskKind.Kickoff, from: 0, to: 0, owner: 0, after: [] },
  { kind: ProjectTaskKind.Discovery, from: 0.02, to: 0.22, owner: 0, after: [0] },
  { kind: ProjectTaskKind.Migration, from: 0.2, to: 0.6, owner: 1, after: [] },
  { kind: ProjectTaskKind.Integrations, from: 0.35, to: 0.8, owner: 2, after: [1] },
  { kind: ProjectTaskKind.Training, from: 0.75, to: 0.96, owner: 3, after: [2] },
  { kind: ProjectTaskKind.GoLive, from: 1, to: 1, owner: 0, after: [4] },
];

function dateKey(time: number): string {
  return new Date(time).toISOString().slice(0, 10);
}

function taskProgress(start: number, end: number, now: number, health: ProjectHealth): number {
  const done = Math.min(1, Math.max(0, (now - start) / (end - start + MS_IN_DAY)));
  const pace = done < 1 && health === ProjectHealth.AtRisk ? AT_RISK_PACE : 1;
  return Math.round(done * pace * 100);
}

function createProject(seed: (typeof PROJECTS)[number], today: number): Project {
  const kickoff = today + seed.kickoff * MS_IN_DAY;
  const tasks: ProjectTask[] = TASKS.map((task, index) => {
    const owner = CONTACT_OWNERS[(seed.owner + task.owner) % CONTACT_OWNERS.length];
    const start = kickoff + Math.round(task.from * seed.length) * MS_IN_DAY;
    const end = kickoff + Math.round(task.to * seed.length) * MS_IN_DAY;
    const milestone = task.from === task.to;
    return {
      id: `${seed.id}-${index + 1}`,
      kind: task.kind,
      ownerId: owner.id,
      ownerName: owner.name,
      start: dateKey(start),
      end: milestone ? null : dateKey(end),
      progress: milestone ? null : taskProgress(start, end, today, seed.health),
      milestone,
      dependsOn: task.after.map((after) => `${seed.id}-${after + 1}`),
    };
  });
  const bars = tasks.filter((task) => task.progress !== null);
  const owner = CONTACT_OWNERS[seed.owner];
  return {
    id: seed.id,
    customer: seed.customer,
    ownerId: owner.id,
    ownerName: owner.name,
    health: seed.health,
    progress: Math.round(bars.reduce((sum, task) => sum + (task.progress ?? 0), 0) / bars.length),
    goLive: dateKey(kickoff + seed.length * MS_IN_DAY),
    tasks,
  };
}

export function createProjectsFixtures(): ProjectsBoard {
  const today = CONTACTS_FIXTURE_NOW;
  const projects = PROJECTS.map((seed) => createProject(seed, today));
  const soon = today + GO_LIVE_SOON_DAYS * MS_IN_DAY;
  return {
    today: new Date(today).toISOString(),
    summary: {
      active: projects.length,
      onTrack: projects.filter((project) => project.health === ProjectHealth.OnTrack).length,
      atRisk: projects.filter((project) => project.health === ProjectHealth.AtRisk).length,
      goLivesSoon: projects.filter((project) => Date.parse(project.goLive) <= soon).length,
    },
    projects,
  };
}
