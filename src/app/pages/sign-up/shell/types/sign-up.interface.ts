import { FormControl } from '@angular/forms';

export interface SignUpControls {
  name: FormControl<string>;
  company: FormControl<string>;
  email: FormControl<string>;
  password: FormControl<string>;
  terms: FormControl<boolean>;
}
