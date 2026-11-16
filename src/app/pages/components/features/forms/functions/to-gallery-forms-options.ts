import { Translation } from '@jsverse/transloco';
import { GalleryFormsOption } from '../types/gallery-forms.interface';

export function toGalleryFormsOptions(
  values: readonly string[],
  labels: Translation | undefined,
): GalleryFormsOption[] {
  return values.map((value) => ({ value, label: labels?.[value] ?? value }));
}
