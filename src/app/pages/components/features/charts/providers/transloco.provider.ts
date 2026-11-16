import { provideTranslocoScope } from '@jsverse/transloco';
import { GALLERY_CHARTS_SCOPE } from '../data/gallery-charts-scope.data';

export function provideGalleryChartsScope() {
  return provideTranslocoScope(GALLERY_CHARTS_SCOPE);
}
