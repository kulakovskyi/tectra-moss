import { TxPillTone } from '@tectra-ng/ui/pill';
import { tectraPrimaryChoices, tectraSurfaceChoices } from '@tectra-ng/themes';
import { AppearanceDensity } from '@moss-api/settings';
import { AppearancePreviewRow } from '../types/appearance-preview-row.interface';
import { AppearancePreviewStatus } from '../types/appearance-preview-status.enum';

export const APPEARANCE_PRIMARY_CHOICES = tectraPrimaryChoices();

export const APPEARANCE_SURFACE_CHOICES = tectraSurfaceChoices();

export const APPEARANCE_DENSITIES: readonly AppearanceDensity[] = [
  AppearanceDensity.Comfortable,
  AppearanceDensity.Compact,
];

export const APPEARANCE_PREVIEW_ROWS: readonly AppearancePreviewRow[] = [
  {
    id: 'olivia',
    name: 'Olivia Hart',
    company: 'Acme Corp',
    status: AppearancePreviewStatus.Customer,
  },
  {
    id: 'daniel',
    name: 'Daniel Reyes',
    company: 'Northwind',
    status: AppearancePreviewStatus.Lead,
  },
  { id: 'priya', name: 'Priya Nair', company: 'Globex', status: AppearancePreviewStatus.Trial },
  { id: 'tom', name: 'Tom Becker', company: 'Initech', status: AppearancePreviewStatus.Customer },
];

export const APPEARANCE_STATUS_TONES: Readonly<Record<AppearancePreviewStatus, TxPillTone>> = {
  [AppearancePreviewStatus.Customer]: 'success',
  [AppearancePreviewStatus.Lead]: 'info',
  [AppearancePreviewStatus.Trial]: 'warn',
};
