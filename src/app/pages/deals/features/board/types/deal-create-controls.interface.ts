import { FormControl } from '@angular/forms';
import { DealStage } from '@moss-api/deals';

export interface DealCreateControls {
  name: FormControl<string>;
  companyId: FormControl<string>;
  ownerId: FormControl<string>;
  stage: FormControl<DealStage>;
  amount: FormControl<number>;
  closeDate: FormControl<Date | null>;
}
