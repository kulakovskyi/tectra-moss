import {
  LandingFeature,
  LandingPipelineStage,
  LandingPlan,
  LandingRevenueMonth,
  LandingShowcaseRow,
  LandingStat,
  LandingTask,
} from '../types/landing.interface';

export const LANDING_FEATURES: readonly LandingFeature[] = [
  { key: 'contacts', icon: 'address-book' },
  { key: 'pipeline', icon: 'objects-column' },
  { key: 'tasks', icon: 'list-check' },
  { key: 'reports', icon: 'chart-line' },
  { key: 'roles', icon: 'shield' },
  { key: 'languages', icon: 'language' },
];

export const LANDING_STEPS: readonly string[] = ['import', 'pipeline', 'invite'];

export const LANDING_PLANS: readonly LandingPlan[] = [
  { key: 'starter', featured: false, perks: ['users', 'contacts', 'pipeline'] },
  { key: 'team', featured: true, perks: ['users', 'contacts', 'pipeline', 'reports'] },
  { key: 'business', featured: false, perks: ['users', 'contacts', 'roles', 'support'] },
];

export const LANDING_FAQ: readonly string[] = ['trial', 'import', 'languages', 'security'];

export const LANDING_STATS: readonly LandingStat[] = [
  { key: 'openDeals', icon: 'briefcase', value: 24 },
  {
    key: 'pipeline',
    icon: 'wallet',
    value: 182400,
    format: { style: 'currency', currency: 'USD', maximumFractionDigits: 0 },
  },
  { key: 'won', icon: 'trophy', value: 9 },
  { key: 'tasks', icon: 'list-check', value: 6 },
];

export const LANDING_SHOWCASE: readonly LandingShowcaseRow[] = [
  { kind: 'pipeline', points: ['stages', 'drag', 'forecast'] },
  { kind: 'revenue', points: ['live', 'compare', 'export'] },
  { kind: 'tasks', points: ['today', 'reminders', 'team'] },
];

export const LANDING_PIPELINE: readonly LandingPipelineStage[] = [
  {
    key: 'lead',
    deals: [
      { company: 'Northwind', amount: 4200 },
      { company: 'Lumen', amount: 8900 },
    ],
  },
  {
    key: 'proposal',
    deals: [
      { company: 'Harbor', amount: 12400 },
      { company: 'Atlas', amount: 6100 },
    ],
  },
  {
    key: 'won',
    deals: [{ company: 'Pinecrest', amount: 31000 }],
  },
];

export const LANDING_REVENUE: readonly LandingRevenueMonth[] = [
  { month: 5, share: 42 },
  { month: 6, share: 55 },
  { month: 7, share: 48 },
  { month: 8, share: 67 },
  { month: 9, share: 74 },
  { month: 10, share: 92 },
];

export const LANDING_REVENUE_TOTAL = 182400;

export const LANDING_TASKS: readonly LandingTask[] = [
  { key: 'call', dueToday: true },
  { key: 'proposal', dueToday: true },
  { key: 'contract', dueToday: false },
  { key: 'demo', dueToday: false },
];
