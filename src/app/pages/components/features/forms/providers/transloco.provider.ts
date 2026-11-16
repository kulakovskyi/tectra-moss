import { provideTranslocoScope } from '@jsverse/transloco';
import { GALLERY_FORMS_SCOPE } from '../data/gallery-forms-scope.data';

export function provideGalleryFormsScope() {
  return provideTranslocoScope(GALLERY_FORMS_SCOPE);
}
