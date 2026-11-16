import { TxChartLegendVariant } from '@tectra-ng/charts/core';
import { GalleryChartsFamily } from '../types/gallery-charts-family.interface';

export const GALLERY_CHARTS_FAMILIES: GalleryChartsFamily[] = [
  { key: 'trends', anchor: 'trends' },
  { key: 'columns', anchor: 'columns' },
  { key: 'shares', anchor: 'shares' },
  { key: 'spread', anchor: 'spread' },
  { key: 'flows', anchor: 'flows' },
];

export const GALLERY_CHART_HEIGHT = 300;
export const GALLERY_CHART_HERO_HEIGHT = 380;
export const GALLERY_CHART_CURRENCY = 'USD';
export const GALLERY_CHART_MONTHS = [
  '2026-01-01',
  '2026-02-01',
  '2026-03-01',
  '2026-04-01',
  '2026-05-01',
  '2026-06-01',
  '2026-07-01',
  '2026-08-01',
  '2026-09-01',
  '2026-10-01',
  '2026-11-01',
  '2026-12-01',
];

export const GALLERY_CHART_SKELETON = '300px';
export const GALLERY_CHART_HERO_SKELETON = '380px';
export const GALLERY_CHART_LEGEND_VARIANTS: TxChartLegendVariant[] = ['dot', 'pill', 'line'];
