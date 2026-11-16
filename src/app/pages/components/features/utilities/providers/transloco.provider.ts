import { provideTranslocoScope } from '@jsverse/transloco';
import { GALLERY_UTILITIES_SCOPE } from '../data/gallery-utilities-scope.data';

export function provideGalleryUtilitiesScope() {
  return provideTranslocoScope(GALLERY_UTILITIES_SCOPE);
}
