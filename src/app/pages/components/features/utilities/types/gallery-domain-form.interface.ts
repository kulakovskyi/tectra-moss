import { FormControl } from '@angular/forms';

export interface GalleryDomainForm {
  domain: FormControl<string>;
  website: FormControl<string>;
  password: FormControl<string>;
  price: FormControl<string>;
}
