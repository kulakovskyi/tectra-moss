import { WorkspaceDateFormat } from './workspace-date-format.enum';

export interface WorkspaceSettings {
  name: string;
  logo: string | null;
  brandColor: string;
  legalName: string;
  website: string;
  supportEmail: string;
  timeZone: string;
  currency: string;
  dateFormat: WorkspaceDateFormat;
  updatedAt: string;
}

export type WorkspaceSettingsDraft = Omit<WorkspaceSettings, 'updatedAt'>;
