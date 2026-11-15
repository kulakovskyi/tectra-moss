import { FormControl } from '@angular/forms';
import { MeetingType } from '@moss-api/calendar';

export interface MeetingFormControls {
  title: FormControl<string>;
  type: FormControl<MeetingType>;
  day: FormControl<Date | null>;
  startsAt: FormControl<string | null>;
  attendeeIds: FormControl<string[]>;
  notes: FormControl<string>;
}
