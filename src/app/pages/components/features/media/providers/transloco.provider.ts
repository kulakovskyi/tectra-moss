import { provideTranslocoScope } from '@jsverse/transloco';
import { GALLERY_MEDIA_SCOPE } from '../data/gallery-media-scope.data';

export function provideGalleryMediaScope() {
  return provideTranslocoScope(GALLERY_MEDIA_SCOPE);
}
