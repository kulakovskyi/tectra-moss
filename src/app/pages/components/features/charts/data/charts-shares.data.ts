import { GalleryGaugeBand } from '../types/gallery-gauge-band.interface';
import { GalleryGaugeMode } from '../types/gallery-gauge-mode.type';
import { GalleryKeyedValue } from '../types/gallery-keyed-value.interface';
import { GalleryNamedValue } from '../types/gallery-named-value.interface';
import { GalleryPieMode } from '../types/gallery-pie-mode.type';
import { GallerySegment } from '../types/gallery-segment.interface';
import { GalleryValueGroup } from '../types/gallery-value-group.interface';
import { GalleryWinRate } from '../types/gallery-win-rate.interface';

export const SHARES_PIE_MODES: GalleryPieMode[] = ['pie', 'donut', 'half'];
export const SHARES_GAUGE_MODES: GalleryGaugeMode[] = ['arc', 'needle'];
export const SHARES_BAR_LIST_TOP = 5;
export const SHARES_BAR_LIST_ALL = 10;

export const SHARES_SOURCES: GalleryKeyedValue[] = [
  { key: 'website', value: 412_000 },
  { key: 'referrals', value: 286_000 },
  { key: 'partners', value: 196_000 },
  { key: 'events', value: 148_000 },
  { key: 'ads', value: 92_000 },
];

export const SHARES_WIN_RATES: GalleryWinRate[] = [
  { key: 'europe', won: 48, closed: 92 },
  { key: 'americas', won: 61, closed: 104 },
  { key: 'asia', won: 27, closed: 66 },
  { key: 'africa', won: 12, closed: 31 },
];

export const SHARES_QUOTA_ACHIEVED = 412_000;
export const SHARES_QUOTA_TARGET = 500_000;
export const SHARES_HEALTH_SCORE = 72;
export const SHARES_HEALTH_BANDS: GalleryGaugeBand[] = [
  { key: 'risk', from: 0, to: 40, tone: 'danger' },
  { key: 'watch', from: 40, to: 70, tone: 'warn' },
  { key: 'healthy', from: 70, to: 100, tone: 'success' },
];

export const SHARES_FUNNEL: GalleryKeyedValue[] = [
  { key: 'leads', value: 1240 },
  { key: 'qualified', value: 640 },
  { key: 'demo', value: 352 },
  { key: 'proposal', value: 188 },
  { key: 'won', value: 94 },
];

export const SHARES_TOP_COMPANIES: GalleryNamedValue[] = [
  { name: 'Acme Corp', value: 186_000 },
  { name: 'Northwind', value: 142_000 },
  { name: 'Globex', value: 128_000 },
  { name: 'Initech', value: 96_000 },
  { name: 'Umbrella Health', value: 71_000 },
  { name: 'Stark Logistics', value: 54_000 },
  { name: 'Wayne Retail', value: 38_000 },
  { name: 'Hooli', value: 31_000 },
  { name: 'Soylent Foods', value: 22_000 },
  { name: 'Vandelay Imports', value: 14_000 },
];

export const SHARES_DEAL_SIZES: GallerySegment[] = [
  { key: 'small', value: 46, tone: 'info' },
  { key: 'medium', value: 31, tone: 'primary' },
  { key: 'large', value: 15, tone: 'warn' },
  { key: 'enterprise', value: 8, tone: 'success' },
];

export const SHARES_SPEND: GalleryValueGroup[] = [
  {
    key: 'people',
    items: [
      { key: 'salaries', value: 160_000 },
      { key: 'training', value: 14_000 },
    ],
  },
  {
    key: 'marketing',
    items: [
      { key: 'ads', value: 42_000 },
      { key: 'events', value: 28_000 },
      { key: 'content', value: 12_000 },
    ],
  },
  {
    key: 'tools',
    items: [
      { key: 'hosting', value: 22_000 },
      { key: 'crm', value: 18_000 },
      { key: 'analytics', value: 9_000 },
    ],
  },
];

export const SHARES_REGION_PRODUCTS: GalleryValueGroup[] = [
  {
    key: 'europe',
    items: [
      { key: 'crm', value: 220_000 },
      { key: 'analytics', value: 120_000 },
      { key: 'support', value: 60_000 },
    ],
  },
  {
    key: 'americas',
    items: [
      { key: 'crm', value: 260_000 },
      { key: 'analytics', value: 90_000 },
      { key: 'support', value: 80_000 },
    ],
  },
  {
    key: 'asia',
    items: [
      { key: 'crm', value: 110_000 },
      { key: 'analytics', value: 70_000 },
      { key: 'support', value: 30_000 },
    ],
  },
];
