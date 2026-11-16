import { TxChartCurve } from '@tectra-ng/charts/core';
import { GalleryRankPerson } from '../types/gallery-rank-person.interface';
import { GallerySparkline } from '../types/gallery-sparkline.interface';
import { GalleryWeeklySeries } from '../types/gallery-weekly-series.interface';

export const TRENDS_CURVES: TxChartCurve[] = ['smooth', 'straight', 'step'];
export const TRENDS_WEEKS = 52;
export const TRENDS_FIRST_WEEK = '2025-11-17';
export const TRENDS_SIGNUP_TARGET = 260;

export const TRENDS_SIGNUPS: GalleryWeeklySeries[] = [
  { key: 'website', base: 120, growth: 1.6, wave: 26, seed: 1.3 },
  { key: 'referrals', base: 54, growth: 0.9, wave: 14, seed: 2.1 },
  { key: 'events', base: 22, growth: 0.4, wave: 18, seed: 3.7 },
];

export const TRENDS_FORECAST_ACTUAL = [
  182,
  196,
  204,
  221,
  235,
  248,
  262,
  null,
  null,
  null,
  null,
  null,
];
export const TRENDS_FORECAST_EXPECTED = [
  182, 196, 204, 221, 235, 248, 262, 274, 288, 301, 316, 330,
];
export const TRENDS_FORECAST_LOW = [182, 196, 204, 221, 235, 248, 262, 262, 266, 270, 275, 279];
export const TRENDS_FORECAST_HIGH = [182, 196, 204, 221, 235, 248, 262, 286, 309, 333, 356, 381];
export const TRENDS_FORECAST_SCALE = 1000;

export const TRENDS_RANK_WEEKS = [
  '2026-09-21',
  '2026-09-28',
  '2026-10-05',
  '2026-10-12',
  '2026-10-19',
  '2026-10-26',
  '2026-11-02',
  '2026-11-09',
];

export const TRENDS_RANKING: GalleryRankPerson[] = [
  { name: 'Olivia Hart', ranks: [2, 1, 1, 2, 1, 1, 2, 1] },
  { name: 'Daniel Reyes', ranks: [1, 2, 3, 1, 2, 3, 3, 2] },
  { name: 'Priya Nair', ranks: [4, 3, 2, 3, 3, 2, 1, 3] },
  { name: 'Tom Becker', ranks: [3, 4, 4, 4, 4, 4, 4, 4] },
];

export const TRENDS_SPARKLINES: GallerySparkline[] = [
  { key: 'visitors', tone: 'primary', values: [12, 14, 13, 17, 19, 18, 22, 24, 23, 27, 29, 31] },
  { key: 'trials', tone: 'info', values: [8, 9, 7, 10, 12, 11, 13, 12, 15, 14, 16, 18] },
  { key: 'won', tone: 'success', values: [3, 4, 4, 5, 4, 6, 7, 6, 8, 9, 8, 10] },
  { key: 'overdue', tone: 'warn', values: [9, 8, 10, 7, 8, 6, 7, 5, 6, 4, 5, 3] },
  { key: 'churn', tone: 'danger', values: [2, 3, 2, 4, 3, 5, 4, 3, 2, 3, 2, 1] },
];
