import { provideTranslocoScope } from '@jsverse/transloco';
import { GALLERY_BUTTONS_SCOPE } from '../data/gallery-buttons-scope.data';

export function provideGalleryButtonsScope() {
  return provideTranslocoScope(GALLERY_BUTTONS_SCOPE);
}
