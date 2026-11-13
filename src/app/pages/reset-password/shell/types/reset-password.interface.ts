import { FormControl } from '@angular/forms';

export interface ResetPasswordControls {
  password: FormControl<string>;
  confirm: FormControl<string>;
}
