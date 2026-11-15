import { FormControl } from '@angular/forms';
import { ApiKeyExpiry, ApiKeyScope } from '@moss-api/api-keys';

export interface ApiKeyFormControls {
  name: FormControl<string>;
  scopes: FormControl<ApiKeyScope[]>;
  expiry: FormControl<ApiKeyExpiry>;
}
