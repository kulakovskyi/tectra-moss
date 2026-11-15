import { FormControl } from '@angular/forms';

export interface InboxComposeControls {
  to: FormControl<string>;
  subject: FormControl<string>;
  text: FormControl<string>;
}
