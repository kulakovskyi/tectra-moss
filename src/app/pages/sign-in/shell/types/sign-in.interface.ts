import { FormControl } from '@angular/forms';

export interface SignInControls {
  email: FormControl<string>;
  password: FormControl<string>;
  remember: FormControl<boolean>;
}
