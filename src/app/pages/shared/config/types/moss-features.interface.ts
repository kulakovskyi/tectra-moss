export interface MossFeatures {
  signUp: boolean;
  commandPalette: boolean;
  contactsExport: boolean;
  contactsBulkActions: boolean;
}

export type MossFeature = keyof MossFeatures;
