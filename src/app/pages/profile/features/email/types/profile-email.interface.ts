import { FormControl } from '@angular/forms';
import { TxIconName } from '@tectra-ng/icons';

export interface ProfileEmailControls {
  email: FormControl<string>;
}

export interface EmailUsage {
  key: string;
  icon: TxIconName;
}
