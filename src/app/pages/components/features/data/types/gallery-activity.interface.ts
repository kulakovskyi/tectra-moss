import { GalleryActivityKind } from './gallery-activity-kind.enum';

export interface GalleryActivity {
  id: number;
  kind: GalleryActivityKind;
  person: string;
  company: string;
}
