import { FormControl } from '@angular/forms';
import { MossRole } from '@moss-api/auth';

export interface UsersInviteControls {
  emails: FormControl<string[]>;
  role: FormControl<MossRole>;
  message: FormControl<string>;
}
