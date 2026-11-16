import { TxSankeyAlign } from '@tectra-ng/charts/sankey';
import { TxGanttBarLabels } from '@tectra-ng/charts/gantt';
import { GalleryFlow } from '../types/gallery-flow.interface';
import { GalleryGanttTask } from '../types/gallery-gantt-task.interface';
import { GalleryOrgPerson } from '../types/gallery-org-person.interface';

export const FLOWS_GANTT_LABELS: TxGanttBarLabels[] = ['auto', 'inside', 'outside', 'none'];
export const FLOWS_SANKEY_ALIGNS: TxSankeyAlign[] = ['justify', 'left'];
export const FLOWS_GANTT_MAX_HEIGHT = '22rem';
export const FLOWS_ORG_HEIGHT = '28rem';

export const FLOWS_GANTT_TASKS: GalleryGanttTask[] = [
  {
    id: 'acme-kickoff',
    kind: 'kickoff',
    company: 'Acme Corp',
    startDay: -24,
    days: 0,
    progress: 100,
    milestone: true,
  },
  {
    id: 'acme-import',
    kind: 'import',
    company: 'Acme Corp',
    startDay: -23,
    days: 9,
    progress: 100,
  },
  {
    id: 'acme-training',
    kind: 'training',
    company: 'Acme Corp',
    startDay: -12,
    days: 14,
    progress: 70,
  },
  {
    id: 'acme-live',
    kind: 'goLive',
    company: 'Acme Corp',
    startDay: 6,
    days: 0,
    progress: 0,
    milestone: true,
  },
  {
    id: 'globex-kickoff',
    kind: 'kickoff',
    company: 'Globex',
    startDay: -8,
    days: 0,
    progress: 100,
    milestone: true,
  },
  { id: 'globex-import', kind: 'import', company: 'Globex', startDay: -7, days: 12, progress: 45 },
  { id: 'globex-setup', kind: 'setup', company: 'Globex', startDay: 3, days: 10, progress: 0 },
  {
    id: 'globex-live',
    kind: 'goLive',
    company: 'Globex',
    startDay: 18,
    days: 0,
    progress: 0,
    milestone: true,
  },
  {
    id: 'northwind-setup',
    kind: 'setup',
    company: 'Northwind',
    startDay: -3,
    days: 8,
    progress: 30,
  },
  {
    id: 'northwind-training',
    kind: 'training',
    company: 'Northwind',
    startDay: 6,
    days: 10,
    progress: 0,
  },
  {
    id: 'northwind-live',
    kind: 'goLive',
    company: 'Northwind',
    startDay: 21,
    days: 0,
    progress: 0,
    milestone: true,
  },
];

export const FLOWS_SANKEY_NODES = [
  'website',
  'referrals',
  'events',
  'qualified',
  'disqualified',
  'won',
  'lost',
  'open',
];

export const FLOWS_SANKEY_LINKS: GalleryFlow[] = [
  { from: 'website', to: 'qualified', deals: 180 },
  { from: 'website', to: 'disqualified', deals: 120 },
  { from: 'referrals', to: 'qualified', deals: 140 },
  { from: 'referrals', to: 'disqualified', deals: 30 },
  { from: 'events', to: 'qualified', deals: 60 },
  { from: 'events', to: 'disqualified', deals: 50 },
  { from: 'qualified', to: 'won', deals: 120 },
  { from: 'qualified', to: 'lost', deals: 150 },
  { from: 'qualified', to: 'open', deals: 110 },
];

export const FLOWS_ORG: GalleryOrgPerson[] = [
  {
    id: 'olivia',
    name: 'Olivia Hart',
    role: 'ceo',
    team: 'leadership',
    reports: [
      {
        id: 'daniel',
        name: 'Daniel Reyes',
        role: 'salesLead',
        team: 'sales',
        reports: [
          { id: 'mia', name: 'Mia Collins', role: 'accountExecutive', team: 'sales', reports: [] },
          { id: 'leo', name: 'Leo Park', role: 'accountExecutive', team: 'sales', reports: [] },
          { id: 'open-ae', name: null, role: 'accountExecutive', team: 'sales', reports: [] },
        ],
      },
      {
        id: 'priya',
        name: 'Priya Nair',
        role: 'successLead',
        team: 'success',
        reports: [
          { id: 'ana', name: 'Ana Silva', role: 'successManager', team: 'success', reports: [] },
          { id: 'sam', name: 'Sam Okafor', role: 'successManager', team: 'success', reports: [] },
        ],
      },
      {
        id: 'tom',
        name: 'Tom Becker',
        role: 'engineeringLead',
        team: 'engineering',
        reports: [
          { id: 'eva', name: 'Eva Novak', role: 'engineer', team: 'engineering', reports: [] },
        ],
      },
    ],
  },
];
