import { FormControl } from '@angular/forms';

export interface NotificationRuleControls {
  email: FormControl<boolean>;
  inApp: FormControl<boolean>;
  push: FormControl<boolean>;
}
