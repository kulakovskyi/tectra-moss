import { AppearancePreviewStatus } from './appearance-preview-status.enum';

export interface AppearancePreviewRow {
  id: string;
  name: string;
  company: string;
  status: AppearancePreviewStatus;
}
