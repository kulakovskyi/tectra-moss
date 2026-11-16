import { provideTranslocoScope } from '@jsverse/transloco';
import { GALLERY_DATA_SCOPE } from '../data/gallery-data-scope.data';

export function provideGalleryDataScope() {
  return provideTranslocoScope(GALLERY_DATA_SCOPE);
}
