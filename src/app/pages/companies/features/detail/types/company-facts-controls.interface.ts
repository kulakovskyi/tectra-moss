import { FormControl } from '@angular/forms';
import { CompanyIndustry, CompanySize } from '@moss-api/companies';

export interface CompanyFactsControls {
  industry: FormControl<CompanyIndustry>;
  size: FormControl<CompanySize>;
  website: FormControl<string>;
  country: FormControl<string>;
  city: FormControl<string>;
  address: FormControl<string>;
  billingEmail: FormControl<string>;
  taxId: FormControl<string>;
  paymentTermsDays: FormControl<number>;
}
