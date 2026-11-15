import { FormControl } from '@angular/forms';
import { WorkspaceDateFormat } from '@moss-api/settings';

export interface SettingsWorkspaceControls {
  name: FormControl<string>;
  logo: FormControl<string | null>;
  brandColor: FormControl<string | null>;
  legalName: FormControl<string>;
  website: FormControl<string>;
  supportEmail: FormControl<string>;
  timeZone: FormControl<string>;
  currency: FormControl<string>;
  dateFormat: FormControl<WorkspaceDateFormat>;
}
