import { FormControl } from '@angular/forms';
import { ContactStatus } from '@moss-api/contacts';

export interface ContactFormControls {
  name: FormControl<string>;
  email: FormControl<string>;
  phone: FormControl<string>;
  company: FormControl<string>;
  jobTitle: FormControl<string>;
  status: FormControl<ContactStatus>;
  ownerId: FormControl<string>;
}

export interface ContactFormOption {
  label: string;
  value: string;
}
