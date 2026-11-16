import { GalleryWeeklySeries } from '../types/gallery-weekly-series.interface';

export function weeklyValues(series: GalleryWeeklySeries, count: number): number[] {
  return Array.from({ length: count }, (_, week) => {
    const noise = Math.sin((week + 1) * series.seed * 12.9898) * 0.5 + 0.5;
    const value =
      series.base +
      series.growth * week +
      Math.sin(week / 4.2 + series.seed) * series.wave +
      noise * series.wave * 0.6;
    return Math.round(value);
  });
}
