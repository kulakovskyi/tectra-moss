import { provideTranslocoScope } from '@jsverse/transloco';
import { GALLERY_FEEDBACK_SCOPE } from '../data/gallery-feedback-scope.data';

export function provideGalleryFeedbackScope() {
  return provideTranslocoScope(GALLERY_FEEDBACK_SCOPE);
}
