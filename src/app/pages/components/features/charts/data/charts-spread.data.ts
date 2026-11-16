import { TxCandlestickVariant } from '@tectra-ng/charts/candlestick';
import { TxRadarChartShape } from '@tectra-ng/charts/radar';
import { GalleryCandle } from '../types/gallery-candle.interface';
import { GalleryNamedValues } from '../types/gallery-named-values.interface';
import { GalleryResponseTimes } from '../types/gallery-response-times.interface';
import { GalleryScatterRep } from '../types/gallery-scatter-rep.interface';

export const SPREAD_CANDLE_VARIANTS: TxCandlestickVariant[] = ['candle', 'ohlc'];
export const SPREAD_RADAR_SHAPES: TxRadarChartShape[] = ['polygon', 'circle'];

export const SPREAD_DEALS: GalleryScatterRep[] = [
  {
    name: 'Olivia Hart',
    deals: [
      { company: 'Acme Corp', cycleDays: 34, amount: 48_000, meetings: 6 },
      { company: 'Globex', cycleDays: 52, amount: 72_000, meetings: 9 },
      { company: 'Initech', cycleDays: 21, amount: 18_000, meetings: 3 },
      { company: 'Hooli', cycleDays: 66, amount: 96_000, meetings: 12 },
      { company: 'Wayne Retail', cycleDays: 28, amount: 26_000, meetings: 4 },
      { company: 'Soylent Foods', cycleDays: 45, amount: 54_000, meetings: 7 },
    ],
  },
  {
    name: 'Daniel Reyes',
    deals: [
      { company: 'Northwind', cycleDays: 41, amount: 38_000, meetings: 5 },
      { company: 'Stark Logistics', cycleDays: 74, amount: 88_000, meetings: 11 },
      { company: 'Vandelay Imports', cycleDays: 18, amount: 12_000, meetings: 2 },
      { company: 'Umbrella Health', cycleDays: 58, amount: 64_000, meetings: 8 },
      { company: 'Cyberdyne', cycleDays: 36, amount: 31_000, meetings: 5 },
    ],
  },
  {
    name: 'Priya Nair',
    deals: [
      { company: 'Massive Dynamic', cycleDays: 30, amount: 42_000, meetings: 5 },
      { company: 'Pied Piper', cycleDays: 24, amount: 22_000, meetings: 3 },
      { company: 'Oscorp', cycleDays: 61, amount: 79_000, meetings: 10 },
      { company: 'Tyrell Systems', cycleDays: 48, amount: 58_000, meetings: 7 },
      { company: 'Gringotts Bank', cycleDays: 82, amount: 112_000, meetings: 14 },
    ],
  },
];

export const SPREAD_CANDLES: GalleryCandle[] = [
  { week: '2026-08-24', open: 410_000, high: 452_000, low: 396_000, close: 438_000, deals: 14 },
  { week: '2026-08-31', open: 438_000, high: 471_000, low: 421_000, close: 426_000, deals: 11 },
  { week: '2026-09-07', open: 426_000, high: 448_000, low: 402_000, close: 441_000, deals: 13 },
  { week: '2026-09-14', open: 441_000, high: 496_000, low: 437_000, close: 488_000, deals: 18 },
  { week: '2026-09-21', open: 488_000, high: 502_000, low: 458_000, close: 463_000, deals: 12 },
  { week: '2026-09-28', open: 463_000, high: 479_000, low: 444_000, close: 472_000, deals: 15 },
  { week: '2026-10-05', open: 472_000, high: 521_000, low: 466_000, close: 514_000, deals: 19 },
  { week: '2026-10-12', open: 514_000, high: 533_000, low: 489_000, close: 497_000, deals: 13 },
  { week: '2026-10-19', open: 497_000, high: 512_000, low: 471_000, close: 508_000, deals: 16 },
  { week: '2026-10-26', open: 508_000, high: 556_000, low: 501_000, close: 549_000, deals: 21 },
  { week: '2026-11-02', open: 549_000, high: 561_000, low: 522_000, close: 531_000, deals: 14 },
  { week: '2026-11-09', open: 531_000, high: 578_000, low: 527_000, close: 571_000, deals: 20 },
];

export const SPREAD_RESPONSE_TIMES: GalleryResponseTimes[] = [
  {
    key: 'email',
    current: [2.1, 3.4, 4.0, 4.6, 5.2, 5.8, 6.5, 7.1, 8.4, 19],
    previous: [2.8, 3.9, 4.8, 5.5, 6.1, 6.9, 7.6, 8.8, 9.9, 22],
  },
  {
    key: 'chat',
    current: [0.1, 0.2, 0.3, 0.3, 0.4, 0.5, 0.6, 0.8, 1.1, 3.2],
    previous: [0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.9, 1.2, 1.6, 4.1],
  },
  {
    key: 'phone',
    current: [0.4, 0.6, 0.9, 1.1, 1.3, 1.6, 1.9, 2.4, 2.8, 6.4],
    previous: [0.5, 0.8, 1.0, 1.3, 1.5, 1.9, 2.3, 2.7, 3.3, 5.9],
  },
  {
    key: 'portal',
    current: [1.2, 1.9, 2.6, 3.1, 3.8, 4.4, 5.0, 5.9, 7.2, 13],
    previous: [1.6, 2.4, 3.0, 3.7, 4.4, 5.2, 6.1, 6.8, 8.1, 15],
  },
];

export const SPREAD_HEATMAP_HOURS = [8, 9, 10, 11, 12, 13, 14, 15, 16, 17];
export const SPREAD_HEATMAP_MORNING_END = 12;
export const SPREAD_HEATMAP_STEPS = 4;
export const SPREAD_HEATMAP_MAX = 80;
export const SPREAD_HEATMAP_FIRST_MONDAY = '2026-11-09';
export const SPREAD_HEATMAP_OPENS = [
  [12, 34, 58, 61, 42, 28, 39, 47, 36, 18],
  [14, 41, 66, 72, 48, 31, 44, 52, 38, 21],
  [11, 38, 62, 70, 51, 35, 47, 55, 41, 19],
  [13, 36, 55, 63, 45, 30, 41, 49, 33, 16],
  [9, 27, 44, 49, 38, 22, 29, 31, 20, 8],
];

export const SPREAD_SKILLS = [
  'prospecting',
  'discovery',
  'demo',
  'negotiation',
  'closing',
  'followUp',
];
export const SPREAD_SKILL_MAX = 10;
export const SPREAD_SKILL_SCORES: GalleryNamedValues[] = [
  { name: 'Olivia Hart', values: [8, 9, 7, 8, 9, 6] },
  { name: 'Daniel Reyes', values: [9, 6, 8, 7, 6, 8] },
  { name: 'Priya Nair', values: [6, 8, 9, 6, 7, 9] },
];
