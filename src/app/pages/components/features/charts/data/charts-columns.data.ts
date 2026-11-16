import { GalleryBulletRep } from '../types/gallery-bullet-rep.interface';
import { GalleryColumnMode } from '../types/gallery-column-mode.type';
import { GalleryKeyedValue } from '../types/gallery-keyed-value.interface';
import { GalleryKeyedValues } from '../types/gallery-keyed-values.interface';

export const COLUMNS_MODES: GalleryColumnMode[] = ['grouped', 'stacked', 'percent'];
export const COLUMNS_QUARTERS = ['q1', 'q2', 'q3', 'q4'];

export const COLUMNS_BOOKINGS: GalleryKeyedValues[] = [
  { key: 'newBusiness', values: [420_000, 510_000, 480_000, 620_000] },
  { key: 'expansion', values: [180_000, 210_000, 260_000, 240_000] },
  { key: 'renewals', values: [300_000, 320_000, 310_000, 360_000] },
];

export const COLUMNS_CUSTOMERS_WON = [14, 11, 9, 16, 12, 18, 15, 13, 19, 17, 21, 24];
export const COLUMNS_CUSTOMERS_LOST = [-4, -6, -11, -5, -8, -3, -7, -12, -4, -6, -5, -3];

export const COLUMNS_REVENUE_WON = [
  182_000, 196_000, 204_000, 221_000, 235_000, 248_000, 262_000, 251_000, 276_000, 289_000, 301_000,
  322_000,
];
export const COLUMNS_REVENUE_PLAN = [
  190_000, 195_000, 200_000, 215_000, 230_000, 240_000, 250_000, 260_000, 270_000, 280_000, 295_000,
  310_000,
];
export const COLUMNS_DEALS_WON = [21, 23, 22, 26, 27, 29, 31, 28, 32, 33, 35, 38];

export const COLUMNS_ARR_OPENING = 1_200_000;
export const COLUMNS_ARR_OPENING_COLOR = 'var(--tx-chart-waterfall-total-color)';
export const COLUMNS_ARR_STEPS: GalleryKeyedValue[] = [
  { key: 'newBusiness', value: 320_000 },
  { key: 'expansion', value: 140_000 },
  { key: 'contraction', value: -60_000 },
  { key: 'churn', value: -110_000 },
];

export const COLUMNS_BULLET_RANGES = [0.6, 0.9, 1.1];
export const COLUMNS_QUOTAS: GalleryBulletRep[] = [
  { name: 'Olivia Hart', won: 412_000, target: 380_000 },
  { name: 'Daniel Reyes', won: 318_000, target: 360_000 },
  { name: 'Priya Nair', won: 296_000, target: 300_000 },
  { name: 'Tom Becker', won: 174_000, target: 280_000 },
];
